# KrishiAI

KrishiAI is a smart farming assistant that brings together crop guidance, disease detection, and weather insights in one place. I built this to make everyday farming decisions easier — quick checks, simple UI, and practical suggestions instead of jargon.

## What it does
- Crop recommendations and seasonal guidance
- Potato disease detection from leaf images
- Weather insights tailored for farm planning
- Clean, mobile‑friendly frontend for quick use

## Tech stack
- **Frontend:** React, Tailwind CSS, DaisyUI
- **Backend:** Django, Django REST framework
- **ML:** TensorFlow / Keras
- **Deployment:** Render (API), Vercel (UI)

## How to run locally

### Backend (Django)
1. Create and activate a Python environment
2. Install dependencies
3. Run the server

### Frontend (React)
1. Install dependencies
2. Start the app

If you’re running the frontend against a local backend, set:

```
REACT_APP_API_BASE_URL=http://127.0.0.1:8000
```

## Notes
- The ML models are included in the repo for easy testing.
- For cloud deploys, consider storing models in a separate bucket and loading them at runtime to keep builds light.

---

If you run into issues or want to improve a feature, feel free to open an issue or PR.
