from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.core.config import get_settings
from app.models import EnhanceResponse, HistoryItem
from app.services.enhancer import enhance_image
from app.services.history_store import append_history, load_history

router = APIRouter(prefix="/api/images", tags=["images"])

ALLOWED_SUFFIXES = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}


@router.post("/enhance", response_model=EnhanceResponse)
async def enhance(file: UploadFile = File(...)):
    settings = get_settings()

    original_name = file.filename or "image.png"
    suffix = Path(original_name).suffix.lower()

    if suffix not in ALLOWED_SUFFIXES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image format. Please upload JPG, PNG, WEBP, or BMP.",
        )

    content = await file.read()
    max_bytes = settings.max_upload_mb * 1024 * 1024

    if len(content) > max_bytes:
        raise HTTPException(
            status_code=413,
            detail=f"File is too large. Max upload size is {settings.max_upload_mb} MB.",
        )

    image_id = uuid4().hex
    input_path = Path("storage/uploads") / f"{image_id}{suffix}"
    output_path = Path("storage/results") / f"{image_id}_enhanced.png"

    input_path.parent.mkdir(parents=True, exist_ok=True)
    input_path.write_bytes(content)

    try:
        algorithm = enhance_image(input_path, output_path)
    except Exception as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    public_base = settings.public_base_url.rstrip("/")
    original_url = f"{public_base}/storage/uploads/{input_path.name}"
    result_url = f"{public_base}/storage/results/{output_path.name}"

    item = {
        "id": image_id,
        "filename": original_name,
        "status": "done",
        "original_url": original_url,
        "result_url": result_url,
        "algorithm": algorithm,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    append_history(item)

    return EnhanceResponse(**item)


@router.get("/history", response_model=list[HistoryItem])
def history():
    return load_history()
