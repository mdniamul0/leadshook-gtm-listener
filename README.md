# LeadsHook GTM Event Listener

**Free Google Tag Manager listener for LeadsHook funnel tracking.** It fires a `<node>_submit` event for every step of an embedded LeadsHook decision tree and one `lead_submit` per lead, so you can track the whole LeadsHook funnel in GA4, Google Ads and Meta.

![LeadsHook GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/

---

## What it does

An embedded LeadsHook tree runs in an iframe and posts messages to your page. LeadsHook sends `LH_Exit` only after a node passes its own validation, so every `LH_Exit` means that step was submitted. This listener reads it and pushes:

```js
{
  event: 'loan_amount_submit',     // node title "Loan amount"
  funnel_step: 1,
  funnel_step_name: 'loan_amount',
  page_path: '/apply'
}
// ...one per step, then once per lead:
{
  event: 'lead_submit',
  funnel_step: 5,
  funnel_step_name: 'lead',
  page_path: '/apply'
}
```

Built-in safety:

- Only accepts messages from `https://` leadshook.io (add your custom LeadsHook domain to `ALLOWED_HOSTS`)
- Answers LeadsHook's 300 ms resend with the message ID, so each message counts once
- Each step once per lead, one `lead_submit` per LeadsHook lead ID
- `lead_submit` fires when email and phone are both given, or on the node IDs you put in `LEAD_NODE_IDS`
- Never sends answers, email or phone

## Install in 6 steps

1. **GTM → Tags → New → Custom HTML.** Paste [`leadshook-gtm-listener.html`](leadshook-gtm-listener.html).
2. Trigger: **All Pages**, or only the page where your tree is embedded. Save.
3. **Triggers → New → Custom Event**, event name `.*_submit$` with **Use regex matching** (funnel steps), and a second one for `lead_submit`.
4. **Variables → New → Data Layer Variable**: `funnel_step`, `funnel_step_name`.
5. Fire your **GA4 event** (`{{Event}}` for steps, `generate_lead` for the lead), **Google Ads conversion** or **Meta Pixel** `Lead` on those triggers.
6. **Preview**, click through the tree with test details, check each step fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `leadshook-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `leadshook-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the pushes look like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** is a full funnel data layer, built and tested on a live LeadsHook loan funnel. Every step event carries the answer and the question number, plus `lead_submit` and `funnel_disqualified` (with the answer that disqualified). It adds email, phone and name (plain and SHA-256 hashed), a ready-made Meta Pixel / CAPI object with `event_id`, fbp, fbc and IP, the LeadsHook lead ID as transaction ID, LeadsHook's IP location, first and last touch UTMs, every ad click ID, first-party cookies and a visitor ID. It also passes UTMs and click IDs into the LeadsHook iframe. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another form tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the tree is not embedded as an iframe on this page, or it loads from a custom domain that is not in `ALLOWED_HOSTS`.
- **No lead_submit:** your tree does not ask for both email and phone. Put the node ID of your last step in `LEAD_NODE_IDS`.
- **See what LeadsHook sends:** `window.addEventListener('message', e => { if (e.data && String(e.data.event).indexOf('LH_') === 0) console.log(e.origin, e.data); });`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). LeadsHook is a trademark of its owner. This project is not made by LeadsHook.
