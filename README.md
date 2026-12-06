# AI Tool Forge SaaS

## Admin Analytics
Visit `/admin`

Access controlled by:
- `ADMIN_EMAILS` env var (comma-separated), or
- Clerk publicMetadata.role = "admin"

Shows total generations, users, upgrades, limit hits, and recent events.

## Email Types
- Generation receipt
- Pro welcome
- Limit warning (when 1 or 0 left)
- Weekly summary (function ready — call from a cron)

Set `EMAIL_FROM` and `RESEND_API_KEY`.
