<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep fixed travel navigation and design metadata in src/lib/travel.ts; store original tour/article prose as individually fetched CDN documents to avoid loading the collection into worker memory.
- Preserve original /booking/:slug, /categories/:slug and article paths with file-based TanStack routes so indexed URLs continue to work.
- All enquiry submissions use server validation and a unique submission key; only an enquiry reference is returned so visitor data remains private.
- Staff operations require authenticated server middleware and a user_roles admin check, with matching RLS policies; role assignment is never self-service.
- Use original photography through CDN asset pointers, with a priority hero and reserved lazy image sizes, to retain authenticity and avoid layout shifts.

- Keep navigation presentation and typography in src/styles.css with semantic colors; the floating masthead switches to an editorial menu before desktop links become crowded.
