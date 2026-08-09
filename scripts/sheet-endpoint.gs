/**
 * Kodastra /sprint → Google Sheets.
 *
 * This file does not run in the Next.js app. Paste it into Google Apps Script
 * and deploy it; the app POSTs to the URL you get back.
 *
 * Full setup steps live in .env.example, next to the variable you'll paste the
 * deployed URL into. The short version: Extensions → Apps Script, paste this,
 * Deploy → New deployment → Web app, Execute as Me, Who has access Anyone,
 * then copy the /exec URL into KODASTRA_SHEET_WEBHOOK_URL.
 *
 * Editing this later: after any change you must Deploy → Manage deployments →
 * edit → Version: New version, or the live URL keeps running the old code.
 *
 * The two tabs are created on first write. Status and Notes are left blank on
 * purpose — they're yours to fill in, which is what turns the Leads tab into a
 * pipeline instead of a log.
 */

var TABS = {
  lead: {
    name: 'Leads',
    headers: ['at', 'ref', 'visit', 'scope', 'timeline', 'budget', 'contact', 'vid'],
    extra: ['Status', 'Notes'],
    widths: { scope: 420, contact: 200 },
  },
  event: {
    name: 'Events',
    headers: ['at', 'ref', 'event', 'detail', 'visit', 'vid', 'path', 'referrer'],
    extra: [],
    widths: { detail: 260, referrer: 260 },
  },
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var tab = TABS[data.kind] || TABS.event;
    var sheet = sheetFor(tab);

    var row = tab.headers.map(function (h) {
      // A real Date sorts and filters; the ISO string would just be text.
      if (h === 'at') return data.at ? new Date(data.at) : new Date();
      return data[h] === undefined || data[h] === null ? '' : data[h];
    });
    sheet.appendRow(row);

    return ContentService.createTextOutput('ok');
  } catch (err) {
    // Never throw: a broken row must not make the app's fetch look successful
    // in one deploy and fail in the next. Log it and move on.
    console.error(err);
    return ContentService.createTextOutput('error');
  }
}

/** Idempotent: creates the tab and its header row the first time it's needed. */
function sheetFor(tab) {
  var doc = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = doc.getSheetByName(tab.name);
  if (sheet) return sheet;

  sheet = doc.insertSheet(tab.name);
  var labels = tab.headers.map(title).concat(tab.extra);
  sheet.appendRow(labels);
  sheet.getRange(1, 1, 1, labels.length).setFontWeight('bold');
  sheet.setFrozenRows(1);

  tab.headers.forEach(function (h, i) {
    if (tab.widths[h]) sheet.setColumnWidth(i + 1, tab.widths[h]);
  });
  return sheet;
}

function title(key) {
  if (key === 'at') return 'When';
  if (key === 'ref') return 'Ref';
  if (key === 'vid') return 'Visitor';
  return key.charAt(0).toUpperCase() + key.slice(1);
}
