# Giving users access

FuelControl only lets in Google accounts that are on an allowlist in Firestore. Every user needs to be added once.

## One-time setup

In Authentication → Sign-in method, both **Google** and **Email/Password** must be enabled (username accounts use Email/Password).

Google sign-in is enabled in the [Firebase console](https://console.firebase.google.com/project/fuel-control-jt473/authentication) → Authentication → Sign-in method → Google.

## Add a user

1. The user opens https://fuel-control-jt473.web.app and either
   - **Registrace**: picks a username (3–30 characters: letters without accents, digits, `.` `-` `_`) and a password (at least 6 characters), or
   - **Přihlásit přes Google**.
2. The app shows the screen **"čeká na schválení"** with the user's **code** (their UID) and a *Kopírovat kód* button. They send you the code.
   You can also find it in the Firebase console → Authentication → **Users** → column *User UID* (username accounts appear as `username@uzivatel.fuelcontrol.app`).
3. In the Firebase console → [Firestore Database](https://console.firebase.google.com/project/fuel-control-jt473/firestore) open the `allowed` collection → **Add document**:
   - **Document ID:** the code
   - Add one field so you know who it is, e.g. `name` (string) = the user's name
4. Save. The user clicks **Zkontrolovat přístup** and is in.

Username accounts have no password reset by e-mail. If someone forgets their password, delete the user in Authentication → Users (and their `allowed` document) and let them register again.

## Remove a user

Delete their document from the `allowed` collection. They lose access immediately (their Google account stays in Authentication; you can delete it there too).

## Why this way

The rules in `firestore.rules` allow reading and writing only for signed-in users that have a document `allowed/<uid>`. Without the allowlist, anyone with a Google account could read and change the data.
