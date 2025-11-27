# train_model.py
# Train small Siamese U-Net on data_small created by make_small_dataset.py
import os, random
import numpy as np
from PIL import Image
from tqdm import tqdm
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
import torchvision.transforms as T

# Simple UNet-like (same as earlier but compact)
class ConvBlock(nn.Module):
    def __init__(self, in_ch, out_ch):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(in_ch, out_ch, 3, padding=1),
            nn.BatchNorm2d(out_ch),
            nn.ReLU(inplace=True),
            nn.Conv2d(out_ch, out_ch, 3, padding=1),
            nn.BatchNorm2d(out_ch),
            nn.ReLU(inplace=True)
        )
    def forward(self, x): return self.conv(x)

class UpBlock(nn.Module):
    def __init__(self, in_ch, out_ch):
        super().__init__()
        self.up = nn.ConvTranspose2d(in_ch, out_ch, 2, stride=2)
        self.conv = ConvBlock(in_ch, out_ch)
    def forward(self, x, skip):
        x = self.up(x)
        x = torch.cat([x, skip], dim=1)
        return self.conv(x)

class SiameseUNet(nn.Module):
    def __init__(self, in_channels=6):
        super().__init__()
        f=[32,64,128]
        self.enc1=ConvBlock(in_channels, f[0])
        self.pool=nn.MaxPool2d(2)
        self.enc2=ConvBlock(f[0], f[1])
        self.enc3=ConvBlock(f[1], f[2])
        self.bottleneck=ConvBlock(f[2], f[2]*2)
        self.up3=UpBlock(f[2]*2, f[2])
        self.up2=UpBlock(f[2], f[1])
        self.up1=UpBlock(f[1], f[0])
        self.final=nn.Conv2d(f[0], 1, 1)
    def forward(self,x):
        e1=self.enc1(x)
        e2=self.enc2(self.pool(e1))
        e3=self.enc3(self.pool(e2))
        b=self.bottleneck(self.pool(e3))
        d3=self.up3(b,e3)
        d2=self.up2(d3,e2)
        d1=self.up1(d2,e1)
        return torch.sigmoid(self.final(d1))

# Dataset
class PairedDataset(Dataset):
    def __init__(self, root="data_small", size=(256,256)):
        self.imgdir=os.path.join(root,"images")
        self.maskdir=os.path.join(root,"masks")
        files = sorted([f for f in os.listdir(self.imgdir) if f.endswith("_before.png")])
        self.ids = [f.split("_before")[0] for f in files]
        self.tf = T.Compose([T.Resize(size), T.ToTensor()])
    def __len__(self): return len(self.ids)
    def __getitem__(self,idx):
        idd=self.ids[idx]
        b = Image.open(os.path.join(self.imgdir, f"{idd}_before.png")).convert("RGB")
        a = Image.open(os.path.join(self.imgdir, f"{idd}_after.png")).convert("RGB")
        m = Image.open(os.path.join(self.maskdir, f"{idd}_mask.png")).convert("L")
        tb=self.tf(b); ta=self.tf(a); tm=T.ToTensor()(m)
        x = torch.cat([tb, ta], dim=0)
        y = (tm>0.5).float()
        return x, y

def dice_loss(pred, target, eps=1e-6):
    pred = pred.view(-1)
    target = target.view(-1)
    inter = (pred * target).sum()
    return 1 - (2*inter + eps)/(pred.sum() + target.sum() + eps)

def train():
    ds = PairedDataset()
    loader = DataLoader(ds, batch_size=2, shuffle=True)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    model = SiameseUNet().to(device)
    opt = torch.optim.Adam(model.parameters(), lr=1e-3)
    bce = nn.BCELoss()
    epochs = 10
    os.makedirs("model", exist_ok=True)
    for ep in range(epochs):
        model.train()
        running = 0.0
        pbar = tqdm(loader, desc=f"ep {ep}")
        for x,y in pbar:
            x = x.to(device); y = y.to(device)
            opt.zero_grad()
            pred = model(x)
            loss = bce(pred, y) + dice_loss(pred, y)
            loss.backward(); opt.step()
            running += loss.item()
            pbar.set_postfix(loss=running/(pbar.n+1))
        torch.save(model.state_dict(), "model/deforest.pth")
    print("Saved model/deforest.pth")

if __name__ == "__main__":
    train()
