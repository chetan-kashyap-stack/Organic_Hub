/**
 * Organic Classes enquiry backend.
 * Paste this whole file into Apps Script (Extensions > Apps Script) from a Google Sheet.
 * Setup steps are in SETUP-DASHBOARD.md.
 */

// 1. CHANGE THIS to your own password. You will type it on the dashboard.
var ADMIN_KEY = 'change-this-password';

var SHEET_NAME = 'Enquiries';
var TIMEZONE = 'Asia/Kolkata';
var HEADERS = ['ID', 'Date', 'Name', 'Class', 'Subject', 'Phone', 'Message', 'Sent to', 'Status', 'Note'];
var STATUSES = ['New', 'In progress', 'Solved'];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  // Plain text everywhere, so phone numbers stay intact and nothing is read as a formula
  sheet.getRange('A:J').setNumberFormat('@');
  return sheet;
}

function reply_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function clean_(value, max) {
  var text = String(value === undefined || value === null ? '' : value).trim();
  return text.length > max ? text.substring(0, max) : text;
}

// Opening the web app URL in a browser shows this, handy to test the deployment.
function doGet() {
  return reply_({ ok: true, message: 'Organic Classes enquiry API is running' });
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (data.action === 'add') return addEnquiry_(data);

    // Everything below needs the password
    if (data.key !== ADMIN_KEY) return reply_({ ok: false, error: 'Wrong password' });

    if (data.action === 'list') return listEnquiries_();
    if (data.action === 'update') return updateEnquiry_(data);

    return reply_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return reply_({ ok: false, error: String(err) });
  }
}

function addEnquiry_(data) {
  var name = clean_(data.name, 100);
  var studentClass = clean_(data.studentClass, 50);
  if (name.length < 2 || !studentClass) {
    return reply_({ ok: false, error: 'Name and class are required' });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var id = Utilities.getUuid().substring(0, 8);
    var date = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd HH:mm');
    var rowValues = [
      id,
      date,
      name,
      studentClass,
      clean_(data.subject, 50),
      clean_(data.phone, 30),
      clean_(data.message, 500),
      clean_(data.sentTo, 50),
      'New',
      ''
    ];
    // Set the new row to plain text BEFORE writing, so a phone like "+91 98765..."
    // is kept as text and not read as a formula (which shows #ERROR!).
    var rowRange = sheet.getRange(sheet.getLastRow() + 1, 1, 1, rowValues.length);
    rowRange.setNumberFormat('@');
    rowRange.setValues([rowValues]);
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: true });
}

function listEnquiries_() {
  var sheet = getSheet_();
  var rows = sheet.getDataRange().getValues();
  var items = [];
  for (var i = rows.length - 1; i >= 1; i--) { // newest first, skip header
    var r = rows[i];
    if (!r[0]) continue;
    items.push({
      id: String(r[0]),
      date: String(r[1]),
      name: String(r[2]),
      studentClass: String(r[3]),
      subject: String(r[4]),
      phone: String(r[5]),
      message: String(r[6]),
      sentTo: String(r[7]),
      status: String(r[8]) || 'New',
      note: String(r[9])
    });
  }
  return reply_({ ok: true, items: items });
}

function updateEnquiry_(data) {
  var id = clean_(data.id, 20);
  if (!id) return reply_({ ok: false, error: 'Missing id' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    var ids = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues();
    for (var i = 1; i < ids.length; i++) {
      if (String(ids[i][0]) === id) {
        var row = i + 1;
        if (data.status !== undefined) {
          if (STATUSES.indexOf(data.status) === -1) return reply_({ ok: false, error: 'Bad status' });
          sheet.getRange(row, 9).setValue(data.status);
        }
        if (data.note !== undefined) {
          sheet.getRange(row, 10).setValue(clean_(data.note, 500));
        }
        return reply_({ ok: true });
      }
    }
  } finally {
    lock.releaseLock();
  }
  return reply_({ ok: false, error: 'Enquiry not found' });
}