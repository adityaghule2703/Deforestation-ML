from datasets import load_dataset
import os

print("📥 Downloading dataset...")

dataset = load_dataset("robmarkcole/deforestation")

# Create folder
os.makedirs("data_real/before", exist_ok=True)
os.makedirs("data_real/after", exist_ok=True)
os.makedirs("data_real/mask", exist_ok=True)

count = 0
for item in dataset['train']:
    before = item['before']
    after = item['after']
    mask = item['label']

    before.save(f"data_real/before/{count}.png")
    after.save(f"data_real/after/{count}.png")
    mask.save(f"data_real/mask/{count}.png")
    count += 1

print(f"✅ Done! Saved {count} image triplets to /data_real")
