# Sudanese Currency Platform

_Started 2026-05-25 02:11 UTC_

---

## User

DarNile 
is the platform that help Sudnese to use hard currncy so that use or by online using VISA or master card and later might used for money transfer within Sudan or cross border

## Assistant

_[tool: list_files]_

_[tool: view_image]_

_[tool: questions_v2]_

Before I start building, I want to pin down a few key directions for DarNile. The napkin sketch gives me the wordmark vibe (handwritten, warm brown/Nile silt color), and the description is clear: a fintech that lets Sudanese users load hard currency onto a virtual VISA/Mastercard for online spending, with future P2P + cross-border transfer.

Let me ask focused questions so the prototype lands right:

## User

Questions answered:
- primary_surface: Both mobile + web dashboard
- core_flows: Onboarding / KYC (ID + selfie), Send money to another DarNile user, Virtual card issuance + reveal, Transaction history, Card freeze / security controls, Top-up wallet (SDG → USD)
- languages: Bilingual toggle in UI
- aesthetic: Confident fintech — deep navy + gold accent
- card_styles: Nile river topography / map motif
- wordmark: Decide for me
- tweaks_focus: Wallet balance + transaction data
- trust_signals: Decide for me

## Assistant

_[tool: update_todos]_

Great — clear direction. Here's my plan:

**System I'll commit to:**
- **Palette**: deep navy `#0B1B2E` ground, gold `#C9A24A` accent, cream `#F5EEDC` paper, with subtle Nile-blue secondary
- **Type**: Instrument Serif (display/wordmark, refined from the sketch), Geist Sans (body), Geist Mono (card numbers/data), Noto Naskh Arabic (RTL)
- **Logo**: refined wordmark inspired by the sketch — handwritten energy translated into a clean italic serif with a flowing Nile underline
- **Card**: deep navy with gold topographic contour lines tracing the Nile's bends
- **Trust signals**: moderate — visible KYC progress, license footer, security icons

**Surfaces I'll build on one design canvas:**
1. Mobile (iOS frame): Onboarding → KYC steps → Home/Wallet → Virtual Card (front/back) → Top-up → Send Money → Transactions → Card Controls
2. Web dashboard (browser frame): wallet overview + card + activity

Let me set up the project.

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: grep]_

_[tool: read_file]_

_[tool: grep]_

_[tool: write_file]_

I have everything I need. Let me build the brand system and screens.

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: done]_

_[tool: read_file]_

## Assistant

_[tool: read_file]_

_[tool: read_file]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: write_file]_

_[tool: show_html]_

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: delete_file]_

_[tool: run_script]_

_[tool: str_replace_edit]_

_[tool: grep]_

_[tool: run_script]_

_[tool: run_script]_

_[tool: str_replace_edit]_

Found it — the `</Icon>` closing tag was missing on the settings line (line got truncated somewhere). Fixing:

_[tool: delete_file]_

_[tool: done]_

_[tool: fork_verifier_agent]_

**DarNile** is up — open `DarNile.html` to explore.

**What's there:**
- **Brand row** — wordmark (EN + AR), palette, two virtual-card finishes (navy + cream)
- **Mobile flow (9 screens)** — Welcome → KYC (ID, selfie) → Wallet home → Top-up → Virtual card → Send money → Activity → Card controls
- **Web dashboard** — sidebar nav, USD balance with sparkline, card preview, stats strip, activity + side panels

**System committed to:**
- Deep navy `#0B1B2E` + gold `#C9A24A`, cream paper, Nile-blue secondary
- Instrument Serif (display, italic), Geist (UI), Geist Mono (data), Noto Naskh (AR)
- "Nile topography" contour motif — gold meander lines — runs through cards, balance hero, KYC screens, and the dashboard sidebar
- Wordmark: italic serif "DarNile" with a flowing underline; AR variant "دار النيل"
- Generic "Nile·Pay" network mark on the card (not recreating Visa/Mastercard branding)

**Tweaks panel** lets you toggle:
- Language (EN / AR with RTL flip)
- Wallet balance, SDG/USD rate, cardholder name
- Card reveal / freeze state

**Next steps you might want:**
- A Send-confirmation/receipt screen + a finished-onboarding success state
- Realistic transition animations between screens (currently each artboard is static)
- An onboarding flow for businesses (separate KYB path)
- Localize SDG rate display + AR numerals

Open any artboard fullscreen by clicking the expand icon; drag headers to reorder; flip languages from the Tweaks toggle in the bottom-right.Acknowledged — verifier completed without raising issues. DarNile is ready to explore.

## User

Save this design as a PDF: DarNile.html

## Assistant

_[tool: write_file]_

_[tool: show_html]_

_[tool: sleep]_

_[tool: get_webview_logs]_

_[tool: open_for_print]_

Opened the print view in a new tab — when the dialog appears, choose **Save as PDF** and select either **Default** or **No margins** for best results (orientation is set per-page automatically: cover & brand pages landscape, mobile screens portrait, web dashboard landscape).

If it didn't open: [Open DarNile print view](https://e53ed9ea-7fdf-4c39-9ad5-e0219e3e080e.claudeusercontent.com/v1/design/projects/e53ed9ea-7fdf-4c39-9ad5-e0219e3e080e/serve/DarNile-print.html?t=cd37fba34e059a5f7e4c9f978b51d67b7e58c9ce7cc218af68a3b5547ff0b834.8d0b16f5-abb4-4bd8-91a6-361e870ae878.73d94292-0794-40d7-b63a-036689a9108d.1779678671&direct=1)

