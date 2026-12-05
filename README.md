# LiveFlow AI — Multimodal WhatsApp Order & Catalog Agent

![n8n](https://img.shields.io/badge/Orchestration-n8n-EA4B71?style=flat-square&logo=n8n&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini_Vision-4285F4?style=flat-square&logo=google&logoColor=white)
![Supabase](https://img.shields.io/badge/Backend-Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![WhatsApp](https://img.shields.io/badge/Channel-WhatsApp_Cloud_API-25D366?style=flat-square&logo=whatsapp&logoColor=white)

**LiveFlow AI** is an AI-powered **WhatsApp commerce agent** designed for merchants operating directly over WhatsApp. It turns unstructured customer messages — including **product photos and voice/text inquiries** — into structured orders and live catalog lookups.

---

## Architecture

```mermaid
flowchart LR
    WA["Customer on WhatsApp"] -->|Text / Image| CLOUD["WhatsApp Cloud API"]
    CLOUD -->|Webhook| N8N["n8n Workflow Orchestrator"]
    N8N -->|Visual Product Matching| GEM["Gemini Vision Model"]
    N8N -->|Read Catalog / Write Order| SUPA[("Supabase PostgreSQL + RLS")]
    N8N -->|Structured Reply & Confirmation| CLOUD
    DASH["Merchant Web Dashboard"] --> SUPA
```

---

## Key Engineering Highlights

- **Multimodal Order Intake**: Customers can send a screenshot or photo of an item on WhatsApp; the workflow uses **Gemini Vision** to identify the product against the merchant's catalog.
- **Versioned Automation**: The full n8n workflow (`n8n/liveflow_whatsapp_agent.json`) and Supabase database migrations (`supabase/`) are version-controlled as code.
- **Built for High-WhatsApp-Penetration Markets**: Solves the real-world *"notebook + WhatsApp"* operational bottleneck for West African commerce without forcing buyers to install a new app.

---

## Development Timeline & Metrics

| Metric | Value |
|---|---|
| **Development Window** | Jun 2026 – Dec 2026 |
| **Active Build Days** | 5 focused engineering days |
| **Commit History** | 25 structured commits |
| **Role** | Solo AI Automation & Full-Stack Engineer |

---

## Tech Stack

- **Orchestration & AI**: n8n (self-hosted Docker), Google Gemini Vision, WhatsApp Cloud API
- **Data & Auth**: Supabase (PostgreSQL + Row Level Security + SQL migrations)
- **Frontend**: Next.js / React merchant dashboard

---

## Author

Built by **Yannick Sica** — Full-Stack Engineer & AI-Native Solo Builder (Abidjan, Côte d'Ivoire).
