# LeadsHook GTM Event Listener

**Free Google Tag Manager listener for LeadsHook tracking.** It fires one `leadshook_form_submit` event when a visitor submits contact details in an embedded LeadsHook decision tree, so you can track LeadsHook leads in GA4, Google Ads and Meta.

![LeadsHook GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/

---

## What it does

An embedded LeadsHook tree runs in an iframe from leadshook.io and posts messages to your page. The `LH_Exit` message carries the lead (`data.eventId` = node ID and lead ID, plus the fields). This listener reads it and pushes:

```js
{
  event: 'leadshook_form_submit',
  form_id: '2002',        // LeadsHook node ID
  lead_id: '885300417',   // LeadsHook lead ID
  page_path: '/apply'
}
```

Built-in safety:

- Only accepts messages from `https://` leadshook.io (add your custom LeadsHook domain to `ALLOWED_HOSTS`)
- Answers LeadsHook's resend with the message ID, so each message counts once
- One event per lead, even when several steps hold contact details
- Fires on the first step with an email or phone, or on `LEAD_NODE_ID` if you set it
- Never sends email, phone or answers

## Install in 6 steps

1. **GTM → Tags → New → Custom HTML.** Paste [`leadshook-gtm-listener.html`](leadshook-gtm-listener.html).
2. Trigger: **All Pages**, or only the page where your tree is embedded. Save.
3. **Triggers → New → Custom Event**, event name `leadshook_form_submit`.
4. **Variables → New → Data Layer Variable**: `form_id`, `lead_id`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Lead` event on that trigger.
6. **Preview**, finish the tree with test details, check that the event fires once, then **Publish**.

## Files

| File | What it is |
|---|---|
| `leadshook-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `leadshook-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds the email, phone and name from the tree (plain and SHA-256 hashed), LeadsHook lead ID, node ID and node title, the other answers, UTM values, every ad click ID, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. It also passes UTMs and click IDs into the LeadsHook iframe so they save on the lead. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another form tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** the tree is not embedded as an iframe on this page, or it loads from a custom domain that is not in `ALLOWED_HOSTS`.
- **Fires too early:** set `LEAD_NODE_ID` to the node ID of your last contact step.
- **See what LeadsHook sends:** `window.addEventListener('message', e => { if (String(e.origin).includes('leadshook')) console.log(e.origin, e.data); });`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). LeadsHook is a trademark of its owner. This project is not made by LeadsHook.
