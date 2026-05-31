# VisionForge API

FastAPI backend for image enhancement.

## Local setup with conda

```bash
conda env create -f environment.yml
conda activate visionforge-backend
copy .env.example .env
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Open:

```text
http://localhost:8000/docs
```

## Local setup with pip

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

## Production start command

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

## Replace the image enhancement algorithm

Replace this function only:

```text
app/services/enhancer.py
enhance_image(input_path, output_path)
```

Keep the API response unchanged so the frontend does not need to change.
