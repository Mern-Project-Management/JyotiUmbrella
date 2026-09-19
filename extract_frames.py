import cv2
import os
import shutil
import numpy as np

video_path = r"C:\Users\Admin\Downloads\Adding_closed_and_open_umbrellas_20260918150512.mp4"
output_dir = "public/frames"

# 1. Clean out all old frames completely
if os.path.exists(output_dir):
    shutil.rmtree(output_dir)
os.makedirs(output_dir, exist_ok=True)

cap = cv2.VideoCapture(video_path)
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

print(f"Source Video: {width}x{height}, Total Frames: {total_frames}, FPS: {fps}")

# Target 150 frames for ultra-smooth 60fps scroll scrubbing
target_count = 150
target_indices = set(np.linspace(0, total_frames - 1, target_count, dtype=int))

target_w = 1440
target_h = int(height * (target_w / width))

current_idx = 0
saved_count = 0

print(f"Extracting {target_count} frames to {output_dir}...")

while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    if current_idx in target_indices:
        frame_resized = cv2.resize(frame, (target_w, target_h), interpolation=cv2.INTER_AREA)
        saved_count += 1
        out_path = os.path.join(output_dir, f"frame_{saved_count:03d}.jpg")
        cv2.imwrite(out_path, frame_resized, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
        
    current_idx += 1

cap.release()
print(f"Successfully extracted {saved_count} frames to {output_dir}!")
