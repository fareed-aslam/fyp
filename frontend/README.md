# Next.js frontend

The public landing page lives at `/`. The founder workspace lives at `/app` and uses the existing FastAPI authentication and opportunity pipeline. The legacy HTML entry point remains available on FastAPI.

See the [visual system](DESIGN.md), [design research](../docs/design-research.md), and [browser verification](../docs/design-qa.md) for the redesign handoff.

## Local development

From the repository root, start FastAPI in one PowerShell terminal.

```powershell
.\.venv\Scripts\python.exe -m src.agentic_os.api.app
```

Start Next.js in a second terminal.

```powershell
cd frontend
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:3000. The current backend has a seeded local demo account at `ahmed@nu.edu.pk` with password `founder123`. Use it for a local review of the analysis and approval flow only.

## Configuration

Next.js forwards `/api/v1/*` to FastAPI at `http://127.0.0.1:8000`. The public learning module at `/learning` runs in Next.js. Copy `.env.example` to `.env.local` to use a different backend. Set `SITE_URL` to the public origin before building for deployment. The workspace is marked `noindex`.

The Google and GitHub demo buttons use FastAPI's existing OAuth sandbox when provider credentials are absent. For production, the backend needs its provider callback and browser session handoff configured and verified. Its current callback implements Google's real token exchange and omits GitHub's. Password authentication and the pipeline use the same-origin Next.js rewrites.

## Production build

```powershell
npm.cmd run build
npm.cmd start
```
