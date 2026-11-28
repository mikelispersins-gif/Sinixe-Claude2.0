"""Remove an image background with the official BiRefNet Hugging Face model.

Install dependencies from requirements.txt first. The first run downloads model
code and weights from the official ZhengPeng7/BiRefNet model repository.
Use only if you trust that upstream source. GPU is strongly recommended.
"""

from __future__ import annotations

import argparse
from pathlib import Path

import torch
from PIL import Image
from torchvision import transforms
from transformers import AutoModelForImageSegmentation


MODEL_ID = "ZhengPeng7/BiRefNet"


def main() -> None:
    parser = argparse.ArgumentParser(description="Remove an image background with BiRefNet.")
    parser.add_argument("input", type=Path, help="Input image path")
    parser.add_argument("--output", type=Path, default=Path("output-transparent.png"))
    args = parser.parse_args()

    if not args.input.is_file():
        raise SystemExit(f"Input image not found: {args.input}")

    device = "cuda" if torch.cuda.is_available() else "cpu"
    print(f"Loading {MODEL_ID} on {device}. The first run may download several GB.")

    # The official BiRefNet model card documents trust_remote_code=True.
    # This executes model implementation code supplied by that model repository.
    model = AutoModelForImageSegmentation.from_pretrained(
        MODEL_ID,
        trust_remote_code=True,
    )
    model.to(device).eval()

    image = Image.open(args.input).convert("RGB")
    original_size = image.size

    preprocess = transforms.Compose(
        [
            transforms.Resize((1024, 1024)),
            transforms.ToTensor(),
            transforms.Normalize(
                [0.485, 0.456, 0.406],
                [0.229, 0.224, 0.225],
            ),
        ]
    )
    tensor = preprocess(image).unsqueeze(0).to(device)

    with torch.inference_mode():
        prediction = model(tensor)
        if isinstance(prediction, (tuple, list)):
            prediction = prediction[-1]
        if isinstance(prediction, dict):
            prediction = prediction.get("logits", next(iter(prediction.values())))
        mask = prediction.sigmoid().squeeze().float().cpu()

    mask_image = transforms.ToPILImage()(mask).resize(original_size, Image.Resampling.LANCZOS)
    output = image.convert("RGBA")
    output.putalpha(mask_image)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    output.save(args.output, format="PNG")
    print(f"Saved transparent image: {args.output}")


if __name__ == "__main__":
    main()
