# AR Anatomy Viewer

Interactive, open 3D and AR viewer for anatomical models (skull, jaw, teeth, vertebrae).
Built for medical and dental education with Google's `<model-viewer>`.

- Live site: https://dnzengou.github.io/ar-model-viewer-su/
- Agent manifest: [`/.well-known/agent.json`](./.well-known/agent.json) · [`/llms.txt`](./llms.txt)
- Scene license: CC BY 4.0

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000. Each model is a hash route: `#/skull`, `#/jaw`, `#/skull-full`, `#/lower-teeth`, `#/vertebrae`.
