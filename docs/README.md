# Self-hosting documentation

Start with the project [README](../README.md) for the quick start and feature
overview. Copy [`.env.example`](../.env.example) to `.env.local` and configure
your Supabase and Meta credentials before running the app.

## Setup and operations

- [Run with Docker](./docker.md) — build and run the app with Docker Compose or
  plain Docker.
- [WhatsApp connection troubleshooting](./whatsapp-connection-troubleshooting.md)
  — diagnose errors while connecting a WhatsApp Business account.
- [Multiple WhatsApp Business Accounts](./multi-waba.md) — configure one or
  several Meta Apps for a deployment.
- [Auth email redirects](./auth-emails.md) — configure confirmation and
  password-reset links for hosted or self-hosted Supabase.
- [AI provider setup](./ai-setup.md) — configure account-level AI providers.
- [Encryption key rotation](./encryption-key-rotation.md) — safely rotate keys
  used to encrypt stored credentials.

## Integrations

- [Public API](./public-api.md) — use the `/api/v1` REST API.
- [MCP server](./mcp.md) — connect AI assistants to the CRM.
