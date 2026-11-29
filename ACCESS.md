# Giving users access

FuelControl only lets in Google accounts that are on an allowlist in Firestore. Every user needs to be added once.

## One-time setup (already done)

Google sign-in is enabled in the [Firebase console](https://console.firebase.google.com/project/fuel-control-jt473/authentication) → Authentication → Sign-in method → Google.

## Add a user

1. The user opens https://fuel-control-jt473.web.app and clicks **Přihlásit přes Google**.
2. The app says they have no access and shows their **user ID** (UID). They send it to you.
   You can also find it in the Firebase console → Authentication → **Users** → column *User UID*.
3. In the Firebase console → [Firestore Database](https://console.firebase.google.com/project/fuel-control-jt473/firestore) open the `allowed` collection → **Add document**:
   - **Document ID:** the user's UID
   - Add one field so you know who it is, e.g. `name` (string) = the user's name
4. Save. The user reloads the app and is in.

## Remove a user

Delete their document from the `allowed` collection. They lose access immediately (their Google account stays in Authentication; you can delete it there too).

## Why this way

The rules in `firestore.rules` allow reading and writing only for signed-in users that have a document `allowed/<uid>`. Without the allowlist, anyone with a Google account could read and change the data.
