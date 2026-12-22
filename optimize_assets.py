from pathlib import Path
from PIL import Image, ImageSequence
import shutil
import subprocess
try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    pass

SOURCE_DIR = Path("src/assets")
SIZES = [400, 800, 1200]
QUALITY = 75

SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic"}
EXCLUDED_DIRS = {"games"}
LOSSLESS_DIRS = {"pixelart"}
GAME_IMAGE_SIZE = (600, 900)
GAME_IMAGE_QUALITY = 78
GAME_ANIMATED_MAX_WIDTH = 500
GAME_ANIMATED_QUALITY = 60


def is_excluded(path: Path) -> bool:
    return any(part.lower() in EXCLUDED_DIRS for part in path.parts)


def is_lossless_asset(path: Path) -> bool:
    return any(part.lower() in LOSSLESS_DIRS for part in path.parts)


def save_variant(img, output_path, width, quality):
    orig_w, orig_h = img.size
    if width < orig_w:
        ratio = width / orig_w
        new_size = (width, int(orig_h * ratio))
        img_resized = img.resize(new_size, Image.Resampling.LANCZOS)
    else:
        img_resized = img

    img_resized.save(
        output_path,
        "WEBP",
        quality=quality,
        method=6,
        optimize=True
    )
    return output_path.stat().st_size


def optimize_image(path: Path):
    ext = path.suffix.lower()
    if ext not in SUPPORTED_EXTS:
        return

    # Skip already generated variants to avoid infinite recursion/re-processing
    if any(path.name.endswith(f"-{s}w.webp") for s in SIZES):
        return

    if is_excluded(path):
        return

    is_pixelart = is_lossless_asset(path)
    is_already_webp = (ext == ".webp")

    if is_already_webp:
        if is_pixelart:
            return
        # Check if all variants already exist to avoid opening the file
        if all(path.with_name(f"{path.stem}-{size}w.webp").exists() for size in SIZES):
            return

    try:
        with Image.open(path) as img:
            orig_size = path.stat().st_size

            if is_pixelart:
                output_path = path.with_suffix(".webp")
                print(f"Applying lossless optimization for pixelart: {path.name}")
                img.save(output_path, "WEBP", lossless=True, optimize=True)
                path.unlink()
            else:
                if img.mode in ("RGBA", "P"):
                    img = img.convert("RGBA")
                else:
                    img = img.convert("RGB")

                # Generate variants only if they don't exist
                generated_any = False
                for size in SIZES:
                    variant_path = path.with_name(f"{path.stem}-{size}w.webp")
                    if not variant_path.exists():
                        new_size = save_variant(img, variant_path, size, QUALITY)
                        print(f"  ✔ {variant_path.name} ({new_size//1024}KB)")
                        generated_any = True

                # Only optimize/convert the main file if it's not already webp
                if not is_already_webp:
                    main_path = path.with_suffix(".webp")
                    main_size = save_variant(img, main_path, 1600, QUALITY)
                    print(f"✔ {path.name} → {main_path.name} ({orig_size//1024}KB -> {main_size//1024}KB)")
                    path.unlink()
                elif generated_any:
                    print(f"✔ Generated missing variants for {path.name}")

    except Exception as e:
        print(f"✖ Failed: {path} ({e})")


def optimize_game_images():
    game_dir = SOURCE_DIR / "games"
    if not game_dir.exists():
        return

    exiftool = "exiftool"
    try:
        subprocess.run([exiftool, "-ver"], check=True, capture_output=True, text=True)
    except FileNotFoundError:
        exiftool = None

    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        encoders = subprocess.run(
            [ffmpeg, "-hide_banner", "-encoders"],
            check=True,
            capture_output=True,
            text=True,
        ).stdout
        if "libwebp_anim" not in encoders:
            ffmpeg = None

    total_before = 0
    total_after = 0
    for path in sorted(game_dir.iterdir()):
        if not path.is_file() or path.suffix.lower() not in SUPPORTED_EXTS or path.suffix.lower() == ".webp":
            continue

        output_path = path.with_suffix(".webp")
        original_size = path.stat().st_size
        total_before += original_size
        with Image.open(path) as source:
            metadata = {
                "exif": source.info.get("exif"),
                "xmp": source.info.get("xmp") or source.info.get("XML:com.adobe.xmp"),
                "icc_profile": source.info.get("icc_profile"),
            }
            animated = getattr(source, "is_animated", False)
            frame_count = getattr(source, "n_frames", 1)
            loop = source.info.get("loop", 0)
            source_width = source.width
            frames = []
            durations = []
            if not (animated and ffmpeg):
                for frame in ImageSequence.Iterator(source):
                    frame_image = frame.convert("RGBA" if frame.mode in ("RGBA", "LA", "P") else "RGB")
                    frame_image.thumbnail(GAME_IMAGE_SIZE, Image.Resampling.LANCZOS)
                    frames.append(frame_image)
                    durations.append(frame.info.get("duration") or 42)

        if animated and ffmpeg:
            subprocess.run(
                [
                    ffmpeg, "-v", "error", "-y", "-i", str(path),
                    "-vf", f"scale={min(GAME_ANIMATED_MAX_WIDTH, source_width)}:-2",
                    "-an", "-map_metadata", "0", "-c:v", "libwebp_anim",
                    "-lossless", "0", "-quality", str(GAME_ANIMATED_QUALITY),
                    "-preset", "picture", "-loop", str(loop), str(output_path),
                ],
                check=True,
                capture_output=True,
                text=True,
            )
        else:
            save_options = {
                "quality": GAME_ANIMATED_QUALITY if animated else GAME_IMAGE_QUALITY,
                "method": 0 if animated else 6,
                **({} if animated else {"optimize": True}),
                **{key: value for key, value in metadata.items() if value},
            }
            if animated:
                frames[0].save(
                    output_path,
                    "WEBP",
                    save_all=True,
                    append_images=frames[1:],
                    duration=durations,
                    loop=loop,
                    **save_options,
                )
            else:
                frames[0].save(output_path, "WEBP", **save_options)

        if exiftool:
            subprocess.run(
                [exiftool, "-TagsFromFile", str(path), "-all:all", "-overwrite_original", str(output_path)],
                check=True,
                capture_output=True,
                text=True,
            )

        output_size = output_path.stat().st_size
        total_after += output_size
        frame_note = f", {frame_count} frames" if animated else ""
        print(f"Game image: {path.name} ({original_size:,} -> {output_size:,} bytes{frame_note})")

    print(f"Game images total: {total_before:,} -> {total_after:,} bytes")
    print("Original game images were retained.")


def main():
    # Collect files first to avoid issues with modifying the dir during iteration
    files = [f for f in SOURCE_DIR.rglob("*") if f.is_file()]
    for file in files:
        optimize_image(file)
    optimize_game_images()

    try:
        subprocess.run([
            "exiftool", "-overwrite_original", "-r",
            "-ext", "jpg", "-ext", "jpeg", "-ext", "png", "-ext", "webp",
            "-if", r"not $Copyright and $Directory !~ m{(?:^|[\\/])games(?:[\\/]|$)}i",
            "-Copyright=Copyright 2026 simon1g.xyz",
            "-Artist=simon1g",
            "-XMP-dc:Rights=Copyright 2026 simon1g.xyz",
            "-XMP-xmpRights:Marked=True",
            "-XMP-xmpRights:WebStatement=https://simon1g.xyz",
            str(SOURCE_DIR),
        ], check=False)
    except FileNotFoundError:
        print("exiftool not found - metadata not added")


if __name__ == "__main__":
    main()