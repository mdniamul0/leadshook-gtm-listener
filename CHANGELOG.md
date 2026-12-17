# Changelog

## v2.0.0 (2026-12-17)

Funnel tracking. Every LeadsHook node now fires its own `<node_title>_submit` event (each once per lead), and the lead event is `lead_submit` (was `leadshook_form_submit`). `lead_submit` fires when email and phone are both given, or on `LEAD_NODE_IDS`. Same origin check, resend answer and dedupe as before. Update your GTM trigger from `leadshook_form_submit` to `lead_submit`.

## v1.0.0 (2026-12-16)

First release. Fires leadshook_form_submit once per lead on the LeadsHook LH_Exit message. Origin check (leadshook.io), message ID answer and dedupe, one event per lead ID, optional LEAD_NODE_ID.
