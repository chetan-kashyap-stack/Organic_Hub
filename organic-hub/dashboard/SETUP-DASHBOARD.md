# Organic Hub: enquiry dashboard setup (about 10 minutes, free)

How it works: when someone fills the form on the website, the enquiry is saved in a Google Sheet and WhatsApp opens as before. `admin.html` reads that sheet and lets you mark each enquiry New, In progress or Solved.

## Step 1: Make the Google Sheet and script

1. Go to sheets.google.com and create a blank sheet. Name it "Organic Classes Enquiries".
2. Click Extensions > Apps Script.
3. Delete everything in the editor and paste the full contents of `Code.gs`.
4. Near the top, change `change-this-password` to your own password. Keep it private.
5. Click the save icon.

## Step 2: Deploy it

1. Click Deploy > New deployment.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set **Execute as: Me**.
4. Set **Who has access: Anyone**.
5. Click Deploy. Google will ask you to authorise. Choose your account, click Advanced, then "Go to (project name)", then Allow.
6. Copy the **Web app URL**. It ends with `/exec`.

Test it: open that URL in a browser. You should see `{"ok":true,"message":"Organic Classes enquiry API is running"}`.

## Step 3: Connect the website

1. Open `index.html` in VS Code.
2. Find `var ENQUIRY_API_URL = "";` and paste your Web app URL between the quotes.
3. Save.

## Step 4: Connect the dashboard

1. Open `dashboard/admin.html` in VS Code.
2. Find `var API_URL = "PASTE_YOUR_WEB_APP_URL_HERE";` and paste the same Web app URL.
3. Save.

## Step 5: Test

1. Open the website, fill the form and press Send on WhatsApp.
2. Open `admin.html` and enter your password. The enquiry should be there.
3. Change its status. Check the sheet, the Status column should change too.

## Putting it online

Upload the whole folder (website, `images` and `dashboard`) to Netlify. The dashboard will be at `yoursite.netlify.app/dashboard/admin.html`. Do not put that link on the website or Instagram.

## Good to know

- Only enquiries sent through the **form** are saved. If someone taps a WhatsApp button on a teacher card, that chat opens directly and is not logged.
- The dashboard does not see WhatsApp replies. Change the status yourself after you reply.
- If you change `Code.gs` later, use Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy. The URL stays the same.
- If the password is wrong or the URL is missing, the login screen shows the reason.
- The sheet is your backup. You can open it any time, sort it, or download it as Excel.
