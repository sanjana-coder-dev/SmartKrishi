
import os
import tempfile
from pathlib import Path
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from starlette.background import BackgroundTask
from pydantic import BaseModel, Field
from scipy.io import wavfile

import inference


# Global model variables
model = None
voice_state = None


# Load Kannada voice model during application startup
@asynccontextmanager
async def lifespan(app: FastAPI):
    global model, voice_state

    print("Loading Kannada voice model...")

    model = inference.load_model()

    voice_path = (
        Path(__file__).resolve().parent
        / "voices"
        / "ahana.wav"
    )

    if not voice_path.exists():
        raise RuntimeError(
            f"Kannada voice file not found: {voice_path}"
        )

    voice_state = model.get_state_for_audio_prompt(voice_path)

    print("Kannada voice model loaded successfully!")

    yield

    print("Kannada voice server stopped.")


# FastAPI application
app = FastAPI(
    title="SmartKrishi Kannada Voice API",
    description="Local Kannada text-to-speech service for SmartKrishi",
    version="1.0.0",
    lifespan=lifespan
)


# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Request model
class SpeakRequest(BaseModel):
    text: str = Field(
        min_length=1,
        max_length=500
    )


# Home endpoint
@app.get("/")
def home():
    return {
        "status": "success",
        "message": "SmartKrishi Kannada Voice API is running"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "ready" if model is not None else "loading"
    }


# Kannada text-to-speech endpoint
@app.post("/speak")
def generate_voice(request: SpeakRequest):

    if model is None or voice_state is None:
        raise HTTPException(
            status_code=503,
            detail="Kannada voice model is not ready"
        )

    text = inference.prepare_text(request.text)

    if not text:
        raise HTTPException(
            status_code=400,
            detail="Please enter Kannada text"
        )

    output_path = None

    try:
        print("Generating Kannada audio...")

        audio = inference.speak(
            model,
            voice_state,
            text
        )

        with tempfile.NamedTemporaryFile(
            suffix=".wav",
            delete=False
        ) as temp_file:
            output_path = temp_file.name

        wavfile.write(
            output_path,
            model.sample_rate,
            audio.detach().cpu().numpy()
        )

        print("Kannada audio generated successfully!")

        return FileResponse(
            output_path,
            media_type="audio/wav",
            filename="kannada_voice.wav",
            background=BackgroundTask(
                os.remove,
                output_path
            )
        )

    except Exception as error:

        if output_path and os.path.exists(output_path):
            os.remove(output_path)

        print("Voice generation error:", error)

        raise HTTPException(
            status_code=500,
            detail="Kannada audio generation failed"
        )


# Run server directly
if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        app,
        host="127.0.0.1",
        port=8002
    )
