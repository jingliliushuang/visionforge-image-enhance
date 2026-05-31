from pathlib import Path
import cv2
import numpy as np


def enhance_image(input_path: Path, output_path: Path) -> str:
    """Replaceable image enhancement entry point.

    Current implementation:
    - mild denoise
    - local contrast enhancement on luminance channel
    - unsharp-mask sharpening
    - small brightness/contrast stabilization

    Later you can replace only this function with Real-ESRGAN, SwinIR,
    GFPGAN, or your own model while keeping the API unchanged.
    """
    image = cv2.imdecode(np.fromfile(str(input_path), dtype=np.uint8), cv2.IMREAD_COLOR)

    if image is None:
        raise ValueError("Unsupported or corrupted image file.")

    denoised = cv2.fastNlMeansDenoisingColored(
        image,
        None,
        h=5,
        hColor=5,
        templateWindowSize=7,
        searchWindowSize=21,
    )

    lab = cv2.cvtColor(denoised, cv2.COLOR_BGR2LAB)
    l_channel, a_channel, b_channel = cv2.split(lab)

    clahe = cv2.createCLAHE(clipLimit=1.8, tileGridSize=(8, 8))
    enhanced_l = clahe.apply(l_channel)

    enhanced_lab = cv2.merge((enhanced_l, a_channel, b_channel))
    contrast_enhanced = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

    blur = cv2.GaussianBlur(contrast_enhanced, (0, 0), sigmaX=1.4)
    sharpened = cv2.addWeighted(contrast_enhanced, 1.55, blur, -0.55, 0)

    final = cv2.convertScaleAbs(sharpened, alpha=1.02, beta=2)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    success, encoded = cv2.imencode(output_path.suffix or ".png", final)

    if not success:
        raise ValueError("Failed to encode enhanced image.")

    encoded.tofile(str(output_path))
    return "opencv-denoise-clahe-unsharp-v1"
