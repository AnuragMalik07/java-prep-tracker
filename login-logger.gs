/**
 * PRIVATE LOGIN LOGGER — Google Apps Script
 * ------------------------------------------
 * This receives sign-in events from the tracker site and appends them to a
 * Google Sheet that ONLY YOU (the sheet owner) can open.
 *
 * SETUP:
 * 1. Create a new Google Sheet in your own Google Drive. Name it e.g. "Prep Site Logins".
 * 2. In that sheet: Extensions -> Apps Script. Delete any code and paste THIS file.
 * 3. Click Deploy -> New deployment -> type "Web app".
 *      - Description: prep-site login logger
 *      - Execute as: Me (your account)
 *      - Who has access: Anyone
 *        (This only allows POSTing a row; nobody can READ your sheet. The sheet
 *         itself stays private to your Google account.)
 * 4. Copy the generated Web app URL.
 * 5. Paste it into index.html as:  const LOGIN_LOG_ENDPOINT = "PASTE_URL_HERE";
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp (server)", "Email", "Name", "Client time", "Page"]);
    }
    var data = {};
    try { data = JSON.parse(e.postData.contents); } catch (err) {}
    sheet.appendRow([
      new Date(),
      data.email || "",
      data.name || "",
      data.time || "",
      data.page || ""
    ]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  }
}
