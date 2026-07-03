# TrustShield AI Prototype

This is a self-contained prototype dashboard built from the project notebook and pitch artifacts.

It now includes lightweight live-feeling scoring:

- Credit applicant re-scoring from notebook-derived posterior mean parameters
- Fraud session playback with sequential probability updates
- Judge-facing views for overview, operations queue, and validation

## Open locally

You can open [index.html](/Users/masa/Documents/Projects/amd/prototype/index.html) directly in a browser.

If you prefer a local server:

```bash
cd /Users/masa/Documents/Projects/amd
python3 -m http.server 4173 --directory prototype
```

Then open `http://127.0.0.1:4173`.
