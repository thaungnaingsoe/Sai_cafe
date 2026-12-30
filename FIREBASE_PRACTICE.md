# Little Oven Cafe — Firebase practice notes

These notes are for practice. Do one step, check it, then go to the next step.

This cafe website is in:

`/Users/thaungnaingsoe/Desktop/Main_app`

---

## 1. What you already have

The cafe website already opens in the browser.

The Firebase library is already installed. That happened when you ran:

```bash
npm install firebase
```

That command only downloaded Firebase into `node_modules`.

It did **not** create:

- `.env`
- `firebase.json`
- `firestore.rules`
- a connection file

Right now the menu is still sample data in `src/data/menu.js`. Orders stay in the browser. Refreshing the page resets them.

---

## 2. Simple words

| Word | Meaning |
|---|---|
| Firebase | Google’s online service for saving app data |
| Firestore | The Firebase database |
| `.env` | A private file that stores your Firebase keys |
| `firebase.json` | A small file that tells Firebase where the rules file is |
| `firestore.rules` | The rule book: who can read or write data |
| Collection | A group of saved items, like `menu` or `orders` |

---

## 3. Open the project first

In Terminal:

```bash
cd /Users/thaungnaingsoe/Desktop/Main_app
ls -la
```

Type the commands with spaces, exactly like this.

Check:

- You should see `package.json`, `src`, and `node_modules`
- You should **not** see `firebase.json` or `firestore.rules` yet

---

## 4. Practice step: create the Firebase project

1. Open [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Click **Add project** or open a project you want to use
3. Give it a name, for example `little-oven-cafe`
4. Finish creating the project

Check: the Firebase project page opens.

---

## 5. Practice step: add a web app

1. On the project page, click the web icon `</>`
2. App nickname: `Little Oven Cafe`
3. Click **Register app**
4. Firebase will show a `firebaseConfig` object
5. Keep that page open. You will copy the values in the next step

The config looks like this:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
}
```

Check: you can see all 6 values.

---

## 6. Practice step: create Firestore

1. In Firebase, open **Build > Firestore Database**
2. Click **Create database**
3. Choose a location close to you
4. For first practice, you can start in **test mode**
5. Click **Create**

Check: Firestore opens and shows an empty database.

Important: test mode is only for practice. Later, publish real rules.

---

## 7. Practice step: create `.env`

In Terminal, inside `Main_app`:

```bash
touch .env
open -e .env
```

Paste this, then replace each empty value with your Firebase config:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Example of how one line looks after filling:

```env
VITE_FIREBASE_PROJECT_ID=little-oven-cafe
```

Rules for `.env`:

- Keep the names starting with `VITE_`
- Do not put spaces around `=`
- Do not share this file
- Do not upload this file to GitHub

Check:

```bash
ls -la .env
```

You should see the `.env` file.

---

## 8. Practice step: create `.env.example`

This file is a blank copy of `.env`. It is safe to share because it has no real keys.

Create a file named `.env.example` with:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Check:

```bash
ls -la .env.example
```

---

## 9. Practice step: create `firestore.rules`

Create a file named `firestore.rules` in `Main_app`.

For first practice, you can use these simple rules:

```txt
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /menu/{itemId} {
      allow read: if true;
      allow write: if true;
    }

    match /orders/{orderId} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

Then in Firebase:

1. Open **Firestore Database > Rules**
2. Paste the same rules
3. Click **Publish**

Check: Firebase says the rules were published.

These practice rules are open. Tighten them before a real public cafe website.

---

## 10. Practice step: create `firebase.json`

Create a file named `firebase.json` in `Main_app` with:

```json
{
  "firestore": {
    "rules": "firestore.rules"
  }
}
```

Check:

```bash
ls -la firebase.json firestore.rules
```

You should see both files.

`firebase.json` does not connect the website by itself. It only points to the rules file.

---

## 11. What is still missing after these files

Even after `.env`, `firebase.json`, and `firestore.rules` exist, the cafe website still needs a connection file, for example:

`src/lib/firebase.js`

That file will:

1. Read the values from `.env`
2. Start Firebase
3. Open Firestore

After that, the app can save menu items and orders.

Until that connection file exists, the website will keep using sample data.

---

## 12. How to know practice is going well

After each step, check one thing only:

1. Firebase project exists
2. Web app config has 6 values
3. Firestore database exists
4. `.env` exists and is filled
5. `.env.example` exists and is empty
6. `firestore.rules` exists
7. Rules are published in Firebase
8. `firebase.json` exists

If a command fails, copy the exact error and the command you typed.

---

## 13. Commands to remember

```bash
cd /Users/thaungnaingsoe/Desktop/Main_app
ls -la
npm run dev
```

Use spaces:

- `ls -la` works
- `ls-la` does not work
- `cp .env.example .env` works
- `cp.env,example .env` does not work

---

## 14. Not in this practice yet

- Do not copy files from `daily-accessories-shop` unless you want that other shop
- Do not expect `npm install firebase` to create `firebase.json`
- Do not put real Firebase keys in screenshots or chat
