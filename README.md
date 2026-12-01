# Rocky's 2027 Savings

A small savings tracker that runs on an iPhone like a normal app. It tracks paychecks, expenses, and progress toward the 2027 goal of $4,000.

## Your data is not in this repository

This repository is public, but it only holds the app's **code**. Every number you type into the app is saved **only on your phone**. Nothing is sent to GitHub or anywhere else.

That also means:

- **Deleting the app icon from your home screen erases your entries.** Save a backup first (Plan tab, "Save a backup").
- The app does not sync between devices. Each phone or browser keeps its own separate copy.

## Install it on your iPhone

1. Open `https://<your-username>.github.io/savings-2027/` in **Safari** (not Chrome).
2. Tap the **Share** button. On newer iOS, tap **•••** first, then **Share**.
3. Tap **Add to Home Screen**, keep the name "Savings", and tap **Add**.
4. Open it from the home screen. It opens full screen, with no address bar, and works without internet.

## Backups

On the **Plan** tab, under **Your data**:

- **Save a backup (.json)**: saves everything into one file. Choose **Save to Files**, then **iCloud Drive**.
- **Export to spreadsheet (.csv)**: a monthly summary plus every expense, for Excel or Google Sheets.
- **Restore from a backup**: pick a backup file. The app shows what is inside and asks before replacing anything.

The Plan tab shows the date of your last backup and reminds you when it has been more than 30 days.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole app: screens, design and calculations |
| `manifest.webmanifest` | Tells the iPhone the app's name, icon and colors |
| `sw.js` | The "service worker": keeps a copy of the app on the phone so it works offline |
| `icons/` | The home screen icons (180, 192 and 512 pixels) |

## Making a change later

1. Edit the file you want to change (for example `index.html`).
2. Open `sw.js` and raise the number on this line by one, for example `savings-v18` becomes `savings-v19`:
   ```js
   const CACHE = "savings-v18";
   ```
   This tells phones a new version exists. If you skip it, the phone keeps showing the old version.
3. Commit the changes. GitHub Pages updates the site in a minute or two.
4. Open the app on the phone. A bar appears saying "A new version of the app is ready". Tap **Update**. Your entries are kept.
