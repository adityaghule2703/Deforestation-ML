# inference.py
import io, base64, cv2, numpy as np
from PIL import Image
import torch, torchvision.transforms as T
from train_model import SiameseUNet  # uses same architecture

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
_transform = T.Compose([T.Resize((256,256)), T.ToTensor()])

def load_model(path="model/deforest.pth"):
    model = SiameseUNet().to(device)
    model.load_state_dict(torch.load(path, map_location=device))
    model.eval()
    return model

def preprocess(img_bytes):
    img = Image.open(io.BytesIO(img_bytes)).convert("RGB")
    return img

def predict_and_format(model, before_bytes, after_bytes):
    bimg = preprocess(before_bytes)
    aimg = preprocess(after_bytes)
    tb = _transform(bimg)
    ta = _transform(aimg)
    inp = torch.cat([tb, ta], dim=0).unsqueeze(0).to(device)
    with torch.no_grad():
        out = model(inp)[0,0].cpu().numpy()
    out8 = (out*255).astype("uint8")
    # resize to original before size
    orig_w, orig_h = bimg.size
    out_resized = cv2.resize(out8, (orig_w, orig_h))
    mask_bin = (out_resized>128).astype("uint8")*255
    # heatmap overlay
    heat = cv2.applyColorMap(out_resized, cv2.COLORMAP_JET)
    before_cv = cv2.cvtColor(np.array(bimg), cv2.COLOR_RGB2BGR)
    before_cv = cv2.resize(before_cv, (orig_w, orig_h))
    overlay = cv2.addWeighted(before_cv, 0.6, heat, 0.4, 0)
    # encode images to base64
    _, buf_mask = cv2.imencode('.png', mask_bin)
    _, buf_heat = cv2.imencode('.png', overlay)
    mask_b64 = base64.b64encode(buf_mask).decode('ascii')
    heat_b64 = base64.b64encode(buf_heat).decode('ascii')
    # metric: avg prob
    avg_prob = float(out.mean())
    return {"mask": mask_b64, "heatmap": heat_b64, "avg_prob": avg_prob}
