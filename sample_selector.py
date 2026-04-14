import os
import random
import shutil

# Correct path based on your structure
source_folder = "data/raw/Stocks"
destination_folder = "data/sample"

os.makedirs(destination_folder, exist_ok=True)

files = [f for f in os.listdir(source_folder) if f.endswith(".txt")]

# Select 40 random stocks
sample_files = random.sample(files, 40)

for file in sample_files:
    shutil.copy(
        os.path.join(source_folder, file),
        os.path.join(destination_folder, file)
    )

print("✅ 40 stock files copied successfully!")