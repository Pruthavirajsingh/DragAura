# Connect the email form to a Google Sheet

Every email entered on the site (homepage, the Follow-the-work modal, and the Join page)
can drop straight into a Google Sheet. It takes about 3 minutes, one time.

## Steps

1. Create a new Google Sheet (any name).
2. In the sheet: **Extensions -> Apps Script**.
3. Delete whatever is there and paste the script below.
4. Click **Deploy -> New deployment**.
5. Click the gear -> choose **Web app**.
6. Set **Execute as: Me**, and **Who has access: Anyone**.
7. Click **Deploy**, authorise when asked, and copy the **Web app URL** (it ends in `/exec`).
8. Open `src/components/Newsletter.jsx` and paste that URL into `const SHEET_ENDPOINT = ''`.

That's it. New signups will append a row with a timestamp, the email, and which page it came from.

## The script

```javascript
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Email', 'Source']);
    }
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([new Date(), data.email, data.source || '']);
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
```

## Notes

- Until you paste the URL, emails are still saved in the visitor's browser (localStorage,
  key `da_subscribers`) so nothing is lost during testing.
- If you redeploy the script later, the `/exec` URL can change. Update `SHEET_ENDPOINT` if so.
- A Google Sheet is fine to start. When the list grows, move to a real email tool
  (Buttondown, Beehiiv) by swapping the same endpoint.
