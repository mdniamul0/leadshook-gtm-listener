/* LeadsHook listener by MD Niamul - mdniamul.com */
/* Free basic version for LeadsHook decision trees embedded as an iframe.
   LeadsHook sends LH_Exit to your page only after a node passes its own
   validation, so every LH_Exit = that step was submitted.
   Pushes <node_title>_submit for every step (e.g. "Loan amount" ->
   loan_amount_submit) and one lead_submit per lead (email and phone given).
   Messages from other sites, repeats and LeadsHook's 300 ms resends push
   nothing. It never sends the answers or contact details people type.
   Using your own domain for LeadsHook? Add it to ALLOWED_HOSTS. */
(function () {
  if (window.__mdnLeadsHookListener) return; // tag fired twice: keep one copy
  window.__mdnLeadsHookListener = true;
  window.dataLayer = window.dataLayer || [];

  var ALLOWED_HOSTS = ['leadshook.io'];
  var LEAD_NODE_IDS = []; // optional: node ID(s) of your final submit step, e.g. ['1356655']
  var seenMessages = {}, seenSteps = {}, stepCount = 0, leadSent = {};

  function snake(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
  function has(list, v) { for (var i = 0; i < list.length; i++) if (String(list[i]) === String(v)) return true; return false; }
  function allowedOrigin(origin) {
    var o = String(origin || '');
    if (o.indexOf('https://') !== 0) return false;
    var host = o.slice(8).split('/')[0].split(':')[0].toLowerCase();
    for (var i = 0; i < ALLOWED_HOSTS.length; i++) {
      var h = ALLOWED_HOSTS[i];
      if (host === h || host.slice(-(h.length + 1)) === '.' + h) return true;
    }
    return false;
  }
  function filled(fields, pattern) {
    if (!fields || !fields.length) return false;
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i] || {};
      if (pattern.test(String(f.name || '')) && f.value && f.value !== 'null') return true;
    }
    return false;
  }
  function push(event, step, name) {
    window.dataLayer.push({ event: event, funnel_step: step, funnel_step_name: name, page_path: location.pathname });
  }

  window.addEventListener('message', function (e) {
    if (!allowedOrigin(e.origin)) return;
    var m = e.data;
    if (!m || typeof m !== 'object' || typeof m.event !== 'string' || m.event.indexOf('LH_') !== 0) return;
    // LeadsHook resends each message every 300 ms until the page answers with its messageID
    try { if (e.source && m.messageID != null) e.source.postMessage(m.messageID, e.origin); } catch (err) {}
    if (m.messageID != null) { if (seenMessages[m.messageID]) return; seenMessages[m.messageID] = true; }
    if (m.event !== 'LH_Exit') return;

    var d = m.data || {}, parts = String(d.eventId || '').split('_');
    var nodeId = parts[0] || '', leadId = parts[1] || 'page';
    var node = d.node || {}, fields = d.data && d.data.fields;
    var name = snake(node.title) || 'node_' + nodeId;

    if (!seenSteps[leadId + '|' + nodeId]) {              // each step once per lead
      seenSteps[leadId + '|' + nodeId] = true;
      stepCount++;
      push(name.slice(0, 33) + '_submit', stepCount, name);
    }
    var isLead = LEAD_NODE_IDS.length ? has(LEAD_NODE_IDS, nodeId)
      : (filled(fields, /email/i) && filled(fields, /phone|mobile/i));
    if (isLead && !leadSent[leadId]) {                    // one lead per LeadsHook lead ID
      leadSent[leadId] = true;
      push('lead_submit', stepCount, 'lead');
    }
  });
})();
