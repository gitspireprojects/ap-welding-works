/**
 * AP Welding & Fabrication Works — Google Sheets Contact Form Pipeline
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet (e.g., "AP Welding Leads").
 * 2. Rename the first tab to "Leads" (or keep Sheet1 — script uses active sheet).
 * 3. Add headers in Row 1:
 *    A1: Timestamp | B1: Name | C1: Mobile | D1: Location | E1: Service Type | F1: Message | G1: Source Page
 * 4. Go to Extensions -> Apps Script, delete any existing code, and paste this entire file.
 * 5. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: "AP Welding Form"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click Deploy, authorize permissions, and copy the Web App URL.
 * 7. Paste that Web App URL into `src/config.js` -> `GOOGLE_SHEETS_WEBAPP_URL`.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.mobile || '',
      data.location || '',
      data.serviceType || '',
      data.message || '',
      data.sourcePage || '/'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Lead saved to Google Sheets' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'AP Welding & Fabrication Works Lead API' }))
    .setMimeType(ContentService.MimeType.JSON);
}
