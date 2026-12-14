/**
 * Buuy The Dip – Website Leads (Google Apps Script)
 * Paste into Extensions → Apps Script of the leads sheet, run setup() once,
 * then Deploy → New deployment → Web app (Execute as: Me, Access: Anyone).
 * Put the web app URL in Vercel as LEADS_WEBHOOK_URL.
 */
const SHEET = 'Leads';
const HEADERS = [
  'Lead ID', 'Submitted (IST)', 'Name', 'Mobile', 'Email', 'Form / page', 'Interest',
  'Experience & message', 'Stock searched', 'Report downloaded', 'UTM source', 'UTM campaign',
  'Status', 'Assigned to', 'Next follow-up', 'Notes',
];
const STATUSES = ['New', 'Contacted', 'Counselling booked', 'Classes attended', 'Enrolled', 'Not interested', 'No response'];

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  const first = ss.getSheets()[0];
  if (first.getName() !== SHEET && first.getLastRow() === 0) ss.deleteSheet(first);
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setBackground('#101C2C').setFontColor('#D6A84F');
  sh.setFrozenRows(1);
  const rows = sh.getMaxRows() - 1;
  sh.getRange(2, 13, rows).setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  sh.getRange(2, 15, rows).setDataValidation(
    SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(true).build()).setNumberFormat('dd-mmm-yyyy');
  const st = sh.getRange(2, 13, rows);
  const color = (text, bg) => SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setBackground(bg).setRanges([st]).build();
  sh.setConditionalFormatRules([
    color('New', '#FFF4CC'), color('Contacted', '#DDEBFF'), color('Counselling booked', '#E3DBFF'),
    color('Classes attended', '#D7F5E3'), color('Enrolled', '#9BE7B8'), color('Not interested', '#F3D3D3'), color('No response', '#E6E6E6'),
  ]);
  [110, 150, 160, 120, 200, 230, 160, 280, 110, 90, 110, 130, 150, 120, 120, 260].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.getRange(2, 4, rows).setNumberFormat('@'); // keep mobile numbers as text
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const cut = (v) => String(v == null ? '' : v).slice(0, 1000);
    if (!d.leadId || !d.name || !(d.mobile || d.email)) return out({ ok: false, error: 'missing fields' });
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET);
    const last = sh.getLastRow();
    if (last > 1) {
      const recent = sh.getRange(Math.max(2, last - 200), 1, Math.min(200, last - 1) + 1, 1).getValues().flat();
      if (recent.indexOf(d.leadId) !== -1) return out({ ok: true, duplicate: true });
    }
    sh.appendRow([
      cut(d.leadId), cut(d.submittedAt), cut(d.name), cut(d.mobile), cut(d.email), cut(d.leadSource), cut(d.interest),
      cut(d.message), cut(d.stock), cut(d.downloadedReport), cut(d.utmSource), cut(d.utmCampaign), cut(d.status || 'New'), '', '', '',
    ]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out({ ok: true, service: 'buuythedip-leads' });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
