# VisionForge

A deployable image enhancement web platform built with FastAPI and React.

## Project structure

```text
visionforge_image_enhance/
├─ backend/                 FastAPI backend
│  ├─ app/services/enhancer.py
│  ├─ requirements.txt
│  └─ environment.yml
└─ frontend/                React + Vite frontend
   ├─ src/
   └─ package.json
```

## Important dependency split

Backend dependencies are Python dependencies:

```text
backend/requirements.txt
backend/environment.yml
```

Frontend dependencies are Node/Vite dependencies:

```text
frontend/package.json
```

Keep them separate when modifying the project.

## Run backend

```bash
cd backend
conda env create -f environment.yml
conda activate visionforge-backend
copy .env.example .env
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

API docs:

```text
http://localhost:8000/docs
```

## Run frontend

```bash
cd frontend
copy .env.example .env
npm install
npm run dev
```

Web app:

```text
http://localhost:5173
```

## Replace image enhancement later

Only replace:

```text
backend/app/services/enhancer.py
```

Keep this function signature:

```python
enhance_image(input_path, output_path) -> str
```

The returned string is shown as the algorithm name in the frontend.

## Deployment notes

Frontend:
- Deploy `frontend/` to Vercel or any static hosting service.
- Set `VITE_API_BASE_URL` to the public backend URL.

Backend:
- Deploy `backend/` to a Python web service.
- Use start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

- Set:
  - `PUBLIC_BASE_URL` to the public backend URL.
  - `FRONTEND_ORIGINS` to the frontend public URL.
