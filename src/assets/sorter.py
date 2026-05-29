#!/usr/bin/env python3
"""
Resize images to 90% of their original dimensions and save at 90% quality
while preserving metadata (EXIF, ICC profile). Writes output files into a
`resized/` subdirectory next to each source directory to avoid overwriting
originals.

Usage:
    python sorter.py [path/to/images]

If no path is supplied it defaults to the project's `src/assets/images` folder.
"""

from PIL import Image
import os
import sys
import shutil
from pathlib import Path


DEFAULT_DIR = Path(__file__).resolve().parent / "images"


def is_image_file(path: Path) -> bool:
    return path.suffix.lower() in {".jpg", ".jpeg", ".png", ".tif", ".tiff", ".webp"}


def process_image(src_path: Path, dst_path: Path, scale=0.9, quality=90):
    try:
        with Image.open(src_path) as img:
            # Preserve ICC profile and EXIF bytes if present
            icc_profile = img.info.get("icc_profile")
            exif_bytes = img.info.get("exif")

            orig_w, orig_h = img.size
            new_size = (max(1, int(orig_w * scale)), max(1, int(orig_h * scale)))

            # Resize using high-quality resampling
            resized = img.resize(new_size, resample=Image.LANCZOS)

            # Ensure destination directory exists
            dst_path.parent.mkdir(parents=True, exist_ok=True)

            save_kwargs = {}
            if exif_bytes:
                save_kwargs["exif"] = exif_bytes
            if icc_profile:
                save_kwargs["icc_profile"] = icc_profile

            # Choose format-specific save options
            fmt = (img.format or dst_path.suffix.replace('.', '')).upper()
            if fmt in {"JPEG", "JPG"}:
                resized = resized.convert("RGB")
                resized.save(dst_path, format="JPEG", quality=quality, optimize=True, **save_kwargs)
            elif fmt == "PNG":
                # PNG uses compression level (0-9). Pillow maps 'quality' differently;
                # we keep default compression but write ICC/EXIF if present.
                resized.save(dst_path, format="PNG", optimize=True, **save_kwargs)
            else:
                # Fallback: save in original format if possible
                resized.save(dst_path, format=img.format, **save_kwargs)

            # Copy filesystem timestamps from source to destination
            try:
                shutil.copystat(src_path, dst_path)
            except Exception:
                pass

            print(f"Saved: {dst_path} ({orig_w}x{orig_h} -> {new_size[0]}x{new_size[1]})")
    except Exception as e:
        print(f"Failed to process {src_path}: {e}")


def main(target_dir: Path):
    if not target_dir.exists():
        print(f"Target directory does not exist: {target_dir}")
        return

    for root, dirs, files in os.walk(target_dir):
        root_path = Path(root)
        # Create a parallel 'resized' folder inside the current root
        out_dir = root_path / "resized"
        for fname in files:
            src = root_path / fname
            if not is_image_file(src):
                continue
            dst = out_dir / fname
            process_image(src, dst, scale=0.8, quality=80)


if __name__ == "__main__":
    arg = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_DIR
    main(arg)