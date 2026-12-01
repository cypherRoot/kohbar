/**
 * RSVP collector for the Kohbar wedding invitation.
 *
 * Setup (about 5 minutes):
 * 1. Create a Google Sheet (e.g. "Saloni & Shreyansh RSVPs").
 * 2. In the sheet: Extensions → Apps Script. Delete the sample code and paste this file.
 * 3. Click Deploy → New deployment → type "Web app".
 *      Execute as: Me        Who has access: Anyone
 * 4. Authorise when asked, then copy the Web app URL (ends in /exec).
 * 5. Paste that URL into CONFIG.rsvpEndpoint in index.html and push.
 *
 * Every RSVP becomes one row in the "RSVP" tab.
 */
const SHEET_NAME = 'RSVP';
const HEADERS = ['Submitted at', 'Name', 'Guests', 'Events', 'Blessing / message', 'Invite link name'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const p = (e && e.parameter) || {};
    sheet.appendRow([
      p.submittedAt ? new Date(p.submittedAt) : new Date(),
      clean(p.name), clean(p.guests), clean(p.events), clean(p.message), clean(p.inviteLink)
    ]);
    return json({ ok: true });
  } catch (err) {
    // the invitation reads this and asks the guest to try again
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// keep cells as plain text so a guest can't inject a spreadsheet formula
function clean(v) {
  const s = String(v || '').slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
