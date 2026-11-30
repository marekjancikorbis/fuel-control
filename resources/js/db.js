import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, onSnapshot, setDoc, deleteDoc, writeBatch } from 'firebase/firestore';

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
export const removeRecord = id => deleteDoc(doc(db, 'records', String(id))).catch(fail);

async function seed({ drivers, vehicles, records }) {
    // Firestore batches are capped at 500 writes.
    for (let i = 0; i < records.length; i += 450) {
        const b = writeBatch(db);
        records.slice(i, i + 450).forEach(r => b.set(doc(db, 'records', String(r.id)), r));
        await b.commit();
    }
    await setDoc(fleetRef, { drivers, vehicles });
}

// mode: 'signin' (forms) | 'loading' | 'pending' (signed in, not approved yet) | 'error'
function showGate(mode, msg = '') {
    el('authGate').hidden = false;
    el('authMsg').textContent = msg;
    el('authForms').hidden = mode !== 'signin';
    el('authPending').hidden = mode !== 'pending';
    el('authOut').hidden = mode === 'signin';
}

// Username accounts are Firebase email/password accounts under a placeholder domain.
// shortcut: no password reset by e-mail for username accounts; give users a real e-mail login if that is needed.
const USER_DOMAIN = 'uzivatel.fuelcontrol.app';
const toEmail = u => (u.includes('@') ? u : `${u}@${USER_DOMAIN}`).trim().toLowerCase();
const authErrors = {
    'auth/invalid-credential': 'Nesprávné jméno nebo heslo.',
    'auth/invalid-email': 'Neplatné uživatelské jméno nebo e-mail.',
    'auth/email-already-in-use': 'Toto uživatelské jméno už někdo používá.',
    'auth/weak-password': 'Heslo musí mít aspoň 6 znaků.',
    'auth/too-many-requests': 'Příliš mnoho pokusů. Zkuste to za chvíli.',
    'auth/network-request-failed': 'Chybí připojení k internetu.',
    'auth/operation-not-allowed': 'Přihlašování heslem není zapnuté (správce: Firebase → Authentication → Email/Password).',
    'auth/popup-closed-by-user': 'Přihlášení bylo zrušeno.',
};
const displayName = u => u.displayName || (u.email || '').replace('@' + USER_DOMAIN, '');
const authError = e => authErrors[e.code] || 'Přihlášení selhalo: ' + e.message;

function setupAuthForms() {
    let register = false;
    const setTab = r => {
        register = r;
        el('tabLogin').setAttribute('aria-selected', String(!r));
        el('tabRegister').setAttribute('aria-selected', String(r));
        el('authNameField').hidden = el('authPass2Field').hidden = !r;
        el('authUserLabel').textContent = r ? 'Uživatelské jméno' : 'Uživatelské jméno nebo e-mail';
        el('authPass').autocomplete = r ? 'new-password' : 'current-password';
        el('authSubmit').textContent = r ? 'Vytvořit účet' : 'Přihlásit';
        el('authError').textContent = '';
    };
    el('tabLogin').onclick = () => setTab(false);
    el('tabRegister').onclick = () => setTab(true);
    el('authForm').onsubmit = async e => {
        e.preventDefault();
        const user = el('authUser').value.trim(), pass = el('authPass').value, err = el('authError');
        err.textContent = '';
        if (register && !/^[a-z0-9._-]{3,30}$/i.test(user)) return (err.textContent = 'Uživatelské jméno: 3–30 znaků, jen písmena bez diakritiky, číslice, tečka, pomlčka nebo podtržítko.');
        if (!user || !pass) return (err.textContent = 'Vyplňte jméno i heslo.');
        if (register && pass !== el('authPass2').value) return (err.textContent = 'Hesla se neshodují.');
        el('authSubmit').disabled = true;
        try {
            if (register) {
                const cred = await createUserWithEmailAndPassword(auth, toEmail(user), pass);
                const name = el('authDisplay').value.trim() || user;
                await updateProfile(cred.user, { displayName: name });
                el('userName').textContent = name;
                el('userInitial').textContent = name.charAt(0).toLocaleUpperCase('cs');
            } else {
                await signInWithEmailAndPassword(auth, toEmail(user), pass);
            }
        } catch (ex) {
            err.textContent = authError(ex);
        } finally {
            el('authSubmit').disabled = false;
        }
    };
    el('authBtn').onclick = () => signInWithPopup(auth, new GoogleAuthProvider()).catch(ex => (el('authError').textContent = authError(ex)));
    el('authCopy').onclick = async () => {
        try { await navigator.clipboard.writeText(el('authCode').textContent); el('authCopy').textContent = 'Zkopírováno'; }
        catch { getSelection().selectAllChildren(el('authCode')); }
    };
    el('authRetry').onclick = () => location.reload();
}

export function watchData({ initial, onData }) {
    setupAuthForms();
    el('authOut').onclick = el('signOutBtn').onclick = () => signOut(auth);
    let unsub = [];
    onAuthStateChanged(auth, user => {
        console.info('[FuelControl] auth:', user ? user.uid : 'signed out');
        unsub.forEach(f => f());
        unsub = [];
        el('signOutBtn').hidden = !user;
        const name = user ? displayName(user) : '';
        el('userName').textContent = name;
        el('userInitial').textContent = name.charAt(0).toLocaleUpperCase('cs');
        if (!user) return showGate('signin', 'Přihlaste se ke svému účtu.');
        showGate('loading', 'Načítám data…');
        let fleet = null, records = null, seeding = false;
        const emit = () => fleet && records && onData({ ...fleet, records });
        const onError = e => {
            console.error('[FuelControl] firestore error', e);
            if (e.code !== 'permission-denied') return showGate('error', 'Chyba databáze: ' + e.message);
            el('authCode').textContent = user.uid;
            showGate('pending', `Účet ${displayName(user)} zatím čeká na schválení správcem.`);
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
