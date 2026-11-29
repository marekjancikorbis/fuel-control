import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, onSnapshot, setDoc, writeBatch } from 'firebase/firestore';

// Public web config (not a secret); access is enforced by firestore.rules.
const app = initializeApp({
    apiKey: 'AIzaSyCWhDFUQHVVNNlcugO6Rk_K3b8FXYoKF-I',
    authDomain: 'fuel-control-jt473.firebaseapp.com',
    projectId: 'fuel-control-jt473',
    storageBucket: 'fuel-control-jt473.firebasestorage.app',
    messagingSenderId: '1071214556038',
    appId: '1:1071214556038:web:99ad50b2d2f4d400757207',
});
const auth = getAuth(app);
// Local cache keeps the app usable offline; writes sync when back online.
// Long polling: some extensions/antivirus/proxies hold back Firestore's streaming connection, leaving the app stuck on cached data.
const db = initializeFirestore(app, {
    localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }),
    experimentalForceLongPolling: true,
});
const fleetRef = doc(db, 'fleet', 'main');
const el = id => document.getElementById(id);

function fail(e) {
    console.error(e);
    alert('Uložení do databáze selhalo: ' + e.message);
}

export const saveFleet = ({ drivers, vehicles }) => setDoc(fleetRef, { drivers, vehicles }).catch(fail);
export const saveRecord = r => setDoc(doc(db, 'records', String(r.id)), r).catch(fail);

async function seed({ drivers, vehicles, records }) {
    // Firestore batches are capped at 500 writes.
    for (let i = 0; i < records.length; i += 450) {
        const b = writeBatch(db);
        records.slice(i, i + 450).forEach(r => b.set(doc(db, 'records', String(r.id)), r));
        await b.commit();
    }
    await setDoc(fleetRef, { drivers, vehicles });
}

function showGate(msg, signedIn) {
    el('authGate').hidden = false;
    el('authMsg').textContent = msg;
    el('authBtn').hidden = signedIn;
    el('authOut').hidden = !signedIn;
}

export function watchData({ initial, onData }) {
    el('authBtn').onclick = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(e => showGate('Přihlášení selhalo: ' + e.message, false));
    el('authOut').onclick = el('signOutBtn').onclick = () => signOut(auth);
    let unsub = [];
    onAuthStateChanged(auth, user => {
        console.info('[FuelControl] auth:', user ? user.uid : 'signed out');
        unsub.forEach(f => f());
        unsub = [];
        el('signOutBtn').hidden = !user;
        const name = user?.displayName || user?.email || '';
        el('userName').textContent = name;
        el('userInitial').textContent = name.charAt(0).toLocaleUpperCase('cs');
        if (!user) return showGate('Přihlaste se účtem Google.', false);
        showGate('Načítám data…', true);
        let fleet = null, records = null, seeding = false;
        const emit = () => fleet && records && onData({ ...fleet, records });
        const onError = e => {
            console.error('[FuelControl] firestore error', e);
            showGate(e.code === 'permission-denied'
                ? `Účet ${user.email} nemá přístup. Správce musí ve Firestore vytvořit dokument allowed/${user.uid}.`
                : 'Chyba databáze: ' + e.message, true);
        };
        unsub.push(onSnapshot(fleetRef, snap => {
            console.info('[FuelControl] fleet snapshot: exists=%s fromCache=%s', snap.exists(), snap.metadata.fromCache);
            if (!snap.exists()) {
                // Empty database: create the (empty) fleet document once.
                if (!snap.metadata.fromCache && !seeding) { seeding = true; seed(initial()).catch(onError); }
                return;
            }
            el('authGate').hidden = true;
            fleet = snap.data();
            emit();
        }, onError));
        unsub.push(onSnapshot(collection(db, 'records'), snap => {
            console.info('[FuelControl] records snapshot: %d docs, fromCache=%s', snap.size, snap.metadata.fromCache);
            records = snap.docs.map(d => d.data()).sort((a, b) => a.id - b.id);
            emit();
        }, onError));
    });
}
