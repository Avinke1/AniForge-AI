# AniForge AI

AniForge AI is a beginner-friendly web prototype for planning AI-assisted animation from text prompts. The first version lets you enter a scene prompt, choose a visual style, and select a clip duration.

## Current status

This is a starter prototype. It accepts and validates animation requests, but it does not generate a video yet. A video-generation provider and secure API-key setup must be added before real clips can be rendered. PDF or manga-page importing is also planned, not implemented.

## Run on Windows with Command Prompt

1. Install Python 3.11 or newer.
2. On this repository page, choose **Code**, then **Download ZIP**, and extract it.
3. Open Command Prompt in the extracted AniForge-AI folder.
4. Create and activate a virtual environment:

   py -m venv .venv
   .venv\Scripts\activate

5. Install the packages:

   py -m pip install -r requirements.txt

6. Start the website:

   py -m uvicorn app.main:app --reload

7. Open http://127.0.0.1:8000 in your browser.

To stop the server, return to Command Prompt and press Ctrl+C.

## Project layout

- app/main.py — FastAPI server and request validation
- app/static/index.html — web page
- app/static/styles.css — page styling
- app/static/app.js — form behavior and API connection
- requirements.txt — Python packages
- .env.example — example environment variable names; never put real API keys in GitHub

## Next development steps

1. Connect a video-generation provider through the backend.
2. Add secure API-key configuration using a local .env file.
3. Add image-reference and PDF import with file-size and file-type checks.
4. Add job progress, generated video preview, and downloads.
5. Add character references so designs remain consistent between shots.

Only upload images, PDFs, and other material that you have permission to use. Do not commit private API keys or large media files.

## License

No license has been selected yet. Until a license is added, others do not automatically receive permission to reuse this code.
