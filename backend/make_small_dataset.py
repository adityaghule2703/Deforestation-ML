# make_small_dataset.py
# Creates a small dataset (S) using public satellite images.
# It downloads a few sample images (real), builds "before" and "after"
# by synthetically removing green areas to simulate deforestation,
# and writes mask files.

import os, io, requests
from PIL import Image, ImageFilter
import numpy as np

OUT_DIR = "data_small"
IM_DIR = os.path.join(OUT_DIR, "images")
MASK_DIR = os.path.join(OUT_DIR, "masks")
os.makedirs(IM_DIR, exist_ok=True)
os.makedirs(MASK_DIR, exist_ok=True)

# Public satellite / aerial images (small). These are real images hosted publicly.
URLS = [
    # sample images — real public domain / commons-type images (small)
    "https://upload.wikimedia.org/wikipedia/commons/6/60/Satellite_image_of_Amazon_Rainforest.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/2/28/Satellite_image_of_Brazilian_Amazon.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/1/10/Sentinel-2_image_example.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/46/Satellite_image_of_indonesia.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/0/0c/Satellite_image_of_deforestation_area.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/8/8b/Satellite_image_of_forest_region.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4b/Satellite_image_of_congo_basin.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/3/37/Satellite_image_of_brazil_rivers.jpg"
]

print("Downloading and preparing small dataset in:", OUT_DIR)
for i, url in enumerate(URLS):
    try:
        r = requests.get(url, timeout=20)
        r.raise_for_status()
        img = Image.open(io.BytesIO(r.content)).convert("RGB")
    except Exception as e:
        print("Failed to download", url, "— skipping:", e)
        continue

    # Resize to moderate size for fast training
    img = img.resize((512, 512))
    # "Before" is the original
    before_path = os.path.join(IM_DIR, f"{i:03d}_before.png")
    img.save(before_path)

    # Create "after" by reducing green (simulate forest loss) in a region
    arr = np.array(img).astype(np.int16)
    rch, gch, bch = arr[:,:,0], arr[:,:,1], arr[:,:,2]
    # Simple green mask detection
    green_mask = (gch > 100) & (gch > rch + 20) & (gch > bch + 20)
    # create a random polygon region to "clear" — here use gaussian blur to create smooth region
    # we will zero out green in a blob region to mimic clearing
    import random
    cx = random.randint(100, 400)
    cy = random.randint(100, 400)
    yy, xx = np.ogrid[:512, :512]
    dist = ((xx - cx)**2 + (yy - cy)**2)**0.5
    blob = (dist < random.randint(50, 140))
    # new after: darken green pixels in blob
    after = arr.copy()
    region = blob & green_mask
    # set green channel to lower value in region; add brownish soil color
    after[:,:,0][region] = (after[:,:,0][region] * 0.6).astype(np.uint8)  # reduce red
    after[:,:,1][region] = (after[:,:,1][region] * 0.3).astype(np.uint8)  # reduce green strongly
    after[:,:,2][region] = (after[:,:,2][region] * 0.5).astype(np.uint8)

    after_img = Image.fromarray(after.astype(np.uint8))
    after_path = os.path.join(IM_DIR, f"{i:03d}_after.png")
    after_img.save(after_path)

    # Mask: pixels changed (region)
    mask = (region).astype(np.uint8) * 255
    mask_img = Image.fromarray(mask)
    mask_path = os.path.join(MASK_DIR, f"{i:03d}_mask.png")
    mask_img.save(mask_path)

    print(f"Saved pair {i:03d} -> before:{before_path}, after:{after_path}, mask:{mask_path}")

print("Done. Dataset created. Files in:", OUT_DIR)
