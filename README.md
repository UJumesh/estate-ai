# EstateAI
### AI-Powered Real Estate Sales Automation Platform

EstateAI is a multi-tenant real estate sales assistant scaffold designed to support customer enquiries, lead qualification, property matching, follow-ups and appointment scheduling.

## Repository layout
- `apps/web` — React frontend
- `apps/api` — FastAPI backend
- `apps/widget` — embeddable customer chat widget
- `apps/admin` — platform administration UI
- `ai` — prompts, model configuration, tools and evaluation
- `packages` — shared types, config and UI components
- `infrastructure` — Docker, reverse proxy and monitoring
- `docs` — architecture, API, database, deployment and security docs

## Status
Initial project scaffold. Features are placeholders until implemented and tested.

## Local backend quick start
1. Create and activate a virtual environment in `apps/api`.
2. Install dependencies: `pip install -r requirements.txt`
3. Copy the root `.env.example` to a local `.env` and configure secrets.
4. From `apps/api`, run: `uvicorn app.main:app --reload`

API docs: `http://127.0.0.1:8000/docs`

## Security
Never commit `.env`, credentials, customer data, or production secrets. Enforce tenant authorization on every database operation before handling real customer data.

## License
Proprietary — see `LICENSE`.
