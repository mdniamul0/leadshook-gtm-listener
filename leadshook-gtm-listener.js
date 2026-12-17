/* LeadsHook listener by MD Niamul - mdniamul.com */
/* Free basic version. Fires one dataLayer event when a visitor submits
   contact details (email or phone) in an embedded LeadsHook decision tree.
   Add your own LeadsHook domain to ALLOWED_HOSTS if you use a custom domain. */
(function () {
  if (window.__mdnLeadsHookBasic) return;
  window.__mdnLeadsHookBasic = true;
  window.dataLayer = window.dataLayer || [];

  var EVENT_NAME = 'leadshook_form_submit';
  var ALLOWED_HOSTS = ['leadshook.io'];
  var LEAD_NODE_ID = ''; /* optional: the node ID of your final contact step */
  var seenMessages = {};
  var sentLeads = {};

  function allowedOrigin(origin) {
    var host = String(origin || '').replace(/^https:\/\//, '');
    if (host === String(origin || '')) return false;
    for (var i = 0; i < ALLOWED_HOSTS.length; i++) {
      var h = ALLOWED_HOSTS[i];
      if (host === h || host.slice(-(h.length + 1)) === '.' + h) return true;
    }
    return false;
  }

  function hasContact(fields) {
    if (!fields || !fields.length) return false;
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i] || {};
      var n = String(f.name || '').toLowerCase();
      if (f.value && (n.indexOf('email') !== -1 || n.indexOf('phone') !== -1 || n.indexOf('mobile') !== -1)) return true;
    }
    return false;
  }

  window.addEventListener('message', function (event) {
    if (!allowedOrigin(event.origin)) return;
    var m = event.data;
    if (!m || typeof m !== 'object' || typeof m.event !== 'string' || m.event.indexOf('LH_') !== 0) return;

    /* LeadsHook resends each message every 300 ms until the page answers with its messageID */
    try { if (event.source && m.messageID != null) event.source.postMessage(m.messageID, event.origin); } catch (e) {}
    if (m.messageID != null) {
      if (seenMessages[m.messageID]) return;
      seenMessages[m.messageID] = true;
    }
    if (m.event !== 'LH_Exit') return;

    var d = m.data || {};
    var parts = String(d.eventId || '').split('_');
    var nodeId = parts[0] || '';
    var leadId = parts[1] || '';
    var fields = d.data && d.data.fields;

    if (LEAD_NODE_ID ? String(nodeId) !== String(LEAD_NODE_ID) : !hasContact(fields)) return;
    var key = leadId || 'page';
    if (sentLeads[key]) return;
    sentLeads[key] = true;

    window.dataLayer.push({
      event: EVENT_NAME,
      form_id: nodeId,
      lead_id: leadId,
      page_path: window.location.pathname
    });
  });
})();
