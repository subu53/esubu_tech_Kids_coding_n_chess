// Esubu Tech: free website audit form backend.
// Writes to the "Esubu Tech site-check leads" Google Sheet (SHEET_ID).
// Each request adds a row to the Leads tab and emails NOTIFY.
var NOTIFY = 'sammy@esubutech.online';
var SHEET_ID = '1uC8NO4rE5BmHHLHuBeVNEyMfwYtuXmZy_cmT0KlFiFk';
var COLS = ['received', 'name', 'business', 'website', 'industry', 'area', 'whatsapp', 'email', 'value_per_customer', 'extra_per_week', 'page_version', 'source'];

// AI & Data Science page (/ai/) problem form.
var AI_COLS = ['received', 'name', 'business', 'website', 'email', 'problem_type', 'goal', 'blocker', 'tried', 'data', 'worth', 'timeline', 'country', 'whatsapp', 'page_version', 'source'];

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p._honey) return reply_(p, true);
  if (p.form === 'ai_problem') return aiProblem_(p);
  if (!p.name || !p.business || !p.website) return reply_(p, false);
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
  if (sh.getLastRow() === 0) { sh.appendRow(COLS); sh.setFrozenRows(1); }
  sh.appendRow(COLS.map(function (c) { return c === 'received' ? new Date() : String(p[c] || '').slice(0, 300); }));
  var body = COLS.slice(1).map(function (c) { return '<b>' + c + '</b>: ' + esc_(p[c] || ''); }).join('<br>');
  var mail = {
    to: NOTIFY,
    subject: 'Site check request: ' + (p.business || '') + ' (' + (p.industry || 'no type') + ', ' + (p.source || 'direct') + ')',
    htmlBody: body + '<br><br><a href="' + ss.getUrl() + '">Open the leads sheet</a>'
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || '')) mail.replyTo = p.email;
  MailApp.sendEmail(mail);
  return reply_(p, true);
}

function aiProblem_(p) {
  if (!p.name || !p.business || !p.goal || !p.blocker) return reply_(p, false);
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sh = ss.getSheetByName('AI leads') || ss.insertSheet('AI leads');
  if (sh.getLastRow() === 0) { sh.appendRow(AI_COLS); sh.setFrozenRows(1); }
  sh.appendRow(AI_COLS.map(function (c) { return c === 'received' ? new Date() : String(p[c] || '').slice(0, 3000); }));
  var body = AI_COLS.slice(1).map(function (c) { return '<b>' + c + '</b>: ' + esc_(p[c] || '').replace(/\n/g, '<br>'); }).join('<br>');
  var mail = {
    to: NOTIFY,
    subject: 'AI problem: ' + (p.business || '') + ' (' + (p.problem_type || 'no type') + ', worth ' + (p.worth || 'not given') + ')',
    htmlBody: body + '<br><br><a href="' + ss.getUrl() + '">Open the leads sheet</a>'
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email || '')) mail.replyTo = p.email;
  MailApp.sendEmail(mail);
  return reply_(p, true);
}

function reply_(p, ok) {
  if (p._ajax) return ContentService.createTextOutput(JSON.stringify({ success: ok })).setMimeType(ContentService.MimeType.JSON);
  return HtmlService.createHtmlOutput(ok
    ? '<p style="font:18px system-ui;padding:40px">Got it. Your 3-point plan arrives within 48 hours on WhatsApp. <a href="https://esubutech.online/techsolutions/free-site-check/">Back to Esubu Tech</a></p>'
    : '<p style="font:18px system-ui;padding:40px">Something was missing. Please WhatsApp your link to 0720 811 346.</p>');
}

function esc_(s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
}

// Run once from the editor: asks for permission, creates the Leads tab and sends a test email.
function setup() {
  doPost({ parameter: { name: 'Setup test', business: 'Esubu Tech (setup)', website: 'https://esubutech.online/', source: 'setup' } });
}
