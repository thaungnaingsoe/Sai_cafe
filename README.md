# Little Oven Cafe

A cafe bakery website. Guests can browse the menu, add coffee and baked goods to a cart, and place a pickup order.

Live website:

`https://thaungnaingsoe.github.io/Sai_cafe/`

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Firebase

This website reads Firebase keys from `.env`.

The menu is saved in the Firestore `menu` collection.
Pickup orders are saved in the Firestore `orders` collection.

After changing `.env`, stop the website and run `npm run dev` again.

Do **not** upload `.env` to GitHub. GitHub Pages uses repository secrets with the same `VITE_FIREBASE_...` names.

`firestore.rules` must also be published in Firebase Console:
Firestore Database > Rules > Publish.

For the online website, add this authorized domain in Firebase Authentication settings:

`thaungnaingsoe.github.io`

## What this website can do

- Browse coffee, bakery, and cake items
- Filter the menu by category
- Add items to a cart and change quantities
- Place a pickup order with name and phone
- See an order confirmation after checkout
- Save menu stock and orders in Firebase
