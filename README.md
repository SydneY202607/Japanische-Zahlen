# Japanese Number Trainer

## Run on iPhone

### Easiest option
Open the app in Safari from a local web server instead of opening files directly.

### Option 1: Use Python HTTP server
From the app folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

### Option 2: Use the app as a standalone web app
On iPhone Safari:
1. Open the app in Safari.
2. Tap the Share button.
3. Choose "Add to Home Screen".
4. Open it from the home screen afterward.

This version uses a web app manifest and service worker to make loading more reliable on Apple devices.
