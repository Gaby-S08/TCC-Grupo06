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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->


## Architecture Decisions

- **Help! domain data & roles:** Store roles exclusively in `public.user_roles` (checked via `SECURITY DEFINER` `public.has_role`), keep `public.profiles` role-free, and claim pre-registered accounts only after verified email ownership (`email_confirmed_at`) so migrated professors and administrators cannot be impersonated.
- **Attachments:** Store ticket evidence photos, chat attachments, and user avatars in the private `help-attachments` bucket and serve them via short-lived signed URLs from authenticated server functions.
- **Portal route protection:** Keep `/portal` under the client-only `_authenticated` layout (`ssr: false`) and authorize all reads/writes through RLS and `requireSupabaseAuth` server functions in `src/lib/help.functions.ts`.
- **Asset QR payload:** Encode the public `/item/$code` URL (published host; preview hosts need Lovable login). Public reads expose only name/description/quantity through `get_public_asset`; authenticated admin details use `getAdminQrAssetFn` with server-side role and active-profile checks.
- **Asset attribution:** A database trigger records the current profile on asset insertion and preserves it on update. Legacy assets retain unknown authorship; show the lab's responsible professor with an explicit label, never as the original creator.
- **Room reports:** Generate the PNG on a canvas, preview it in-page, and print via a hidden iframe (no pop-ups) so it works inside embedded previews.
- **Installed app vs browser sessions:** `src/lib/app-session-isolation.ts` (imported first in `__root.tsx`) prefixes `sb-*` storage keys and BroadcastChannels in standalone display mode, so the installed app and browser tab keep independent logins (same origin otherwise shares one session).
