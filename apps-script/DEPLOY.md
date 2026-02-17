# Google Apps Script Setup

1. Open [https://script.new](https://script.new).
2. Replace the default file with the code from:
   - `/Users/hrishinandanmacbook/Documents/New project/apps-script/Code.gs`
3. Update `DEFAULT_SHEET_ID` in `Code.gs` (or keep it and pass `sheetId` from frontend).
4. Save the project.
5. Deploy as Web App:
   - `Deploy` -> `New deployment`
   - Type: `Web app`
   - Execute as: `Me`
   - Who has access: `Anyone`
6. Copy the web app URL.
7. Set these values in:
   - `/Users/hrishinandanmacbook/Documents/New project/src/data/portfolioData.json`
   - `contactForm.appScriptUrl = <your_web_app_url>`
   - `contactForm.sheetId = <your_google_sheet_id>`

## Test request

Use this command after deployment:

```bash
curl -X POST "YOUR_WEB_APP_URL" \
  -H "Content-Type: text/plain" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "message":"Hello from curl",
    "sheetId":"YOUR_SHEET_ID",
    "source":"portfolio-contact-form",
    "submittedAt":"2026-02-16T00:00:00.000Z"
  }'
```
