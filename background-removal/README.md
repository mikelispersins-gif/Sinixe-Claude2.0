# BiRefNet background removal

This optional tool uses the **official** [ZhengPeng7/BiRefNet](https://github.com/ZhengPeng7/BiRefNet) model to separate a foreground subject from its background and save a transparent PNG.

## Important

- BiRefNet is a model, not a lightweight command-line utility.
- The first run downloads model code and large model weights.
- A CUDA-capable GPU is strongly recommended. CPU inference may be very slow.
- The model loader uses `trust_remote_code=True`, as documented by the model authors. This runs Python code supplied by the model repository. Review and trust that source before running it.
- This is not installed into the GitHub Actions video-render workflow. That workflow is CPU-based and should stay fast and predictable.

## Setup

Use Python 3.11 in a virtual environment, then install:

```bash
python -m pip install -r requirements.txt
python -m pip install torchvision
```

## Run

```bash
python remove_bg.py input.jpg --output output-transparent.png
```

The output is a PNG with an alpha channel. Keep the original image; this script writes a separate output file.

Official model details and model variants: https://github.com/ZhengPeng7/BiRefNet
