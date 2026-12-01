/**
 * Flint B1 test revision page -> "Flint B1 – Test revision answers" Google Sheet.
 * https://docs.google.com/spreadsheets/d/1SzNfCWKuYLCB6s9QLZ_xhQjCc-CeGghq3eCafXNiEC4/edit
 *
 * Setup (once, about 2 minutes):
 * 1. Open the sheet. Extensions > Apps Script.
 * 2. Delete everything in Code.gs, paste this whole file, and Save.
 * 3. Deploy > New deployment > gear icon > Web app.
 *    Execute as: Me. Who has access: Anyone. Deploy, then allow the permissions
 *    (Advanced > Go to ... (unsafe) > Allow: it is your own script).
 * 4. Copy the Web app URL (ends with /exec) and put it in flint-b1/config.js (window.SHEET_URL),
 *    or send it to Claude to add.
 *
 * What it writes (one submission = one "Send to my teacher" click):
 * - Scores: one row per submission: time, student, score per checked task, total, submission id.
 *   A submission sent twice (same id) is written only once.
 * - Answers: one row per answer: time, student, task, item, question, answer, correct?, key or model answer.
 */
var SCORES = 'Scores', ANSWERS = 'Answers';

function doGet() { return out({ ok: true, sheet: SpreadsheetApp.getActiveSpreadsheet().getName() }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sc = ss.getSheetByName(SCORES), an = ss.getSheetByName(ANSWERS);
    var last = sc.getLastRow();
    if (last > 1) {
      var ids = sc.getRange(2, 10, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === d.id) return out({ ok: true, duplicate: true });
    }
    var when = new Date(d.at || Date.now());
    var s = d.scores || {};
    function f(k) { return s[k] ? s[k][0] + ' / ' + s[k][1] : ''; }
    sc.appendRow([when, d.student || '', f('t2'), f('t3'), f('t4a'), f('t4b'), f('t5a'), f('t7'),
      d.total ? d.total[0] + ' / ' + d.total[1] : '', d.id || '']);
    var rows = (d.answers || []).map(function (a) {
      return [when, d.student || '', a.task || '', a.item || '', a.question || '', a.answer || '',
        a.correct === true ? 'Yes' : a.correct === false ? 'No' : '', a.key || ''];
    });
    if (rows.length) an.getRange(an.getLastRow() + 1, 1, rows.length, 8).setValues(rows);
    return out({ ok: true, added: rows.length });
  } catch (err) {
    return out({ ok: false, error: String(err && err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
