// PIKAM Firebase Tracker
console.log("-EXE firebase");

const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDetyBIOAEflYoI-za0j7t5KcC7UWU9q0I",
    authDomain: "prime-261c9.firebaseapp.com",
    databaseURL: "https://prime-261c9-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "prime-261c9",
    storageBucket: "prime-261c9.firebasestorage.app",
    messagingSenderId: "342212577964",
    appId: "1:342212577964:web:6e27eb4f0ff25d944f2d09"
};

let _fbApp = null;
let _fbDb  = null;

function _initFirebase() {
    if (_fbApp) return;
    _fbApp = firebase.initializeApp(FIREBASE_CONFIG);
    _fbDb  = firebase.database();
    console.log("Firebase inicializado");
}

// Firebase key-safe: no permite . # $ / [ ]
function _fbKey(str) {
    return String(str).trim().toUpperCase().replace(/[.#$/[\]]/g, '_');
}

function _showFbResponse(msg, ok) {
    const el = document.getElementById('fb_tracker_response');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    el.style.background = ok ? '#4CAF50' : '#f44336';
    el.style.color = 'white';
    if (ok) setTimeout(() => { el.style.display = 'none'; }, 3000);
    console.log("AQUI DESPUES");
}

function RegistrarPesada() {
    const matEl = document.getElementById('mat');
    const albEl = document.getElementById('alb');
    const mat   = matEl ? matEl.value.trim().toUpperCase() : '';
    const alb   = albEl ? albEl.value.trim() : '';

    if (!mat) { _showFbResponse('⚠ Introduce la matrícula', false); return; }
    if (!alb) { _showFbResponse('⚠ Introduce el albarán',   false); return; }

    if (!navigator.geolocation) {
        _showFbResponse('✗ GPS no disponible en este dispositivo', false);
        return;
    }

    _showFbResponse('Obteniendo GPS...', true);

    navigator.geolocation.getCurrentPosition(
        function(pos) {
            const lat  = parseFloat(pos.coords.latitude.toFixed(6));
            const lng  = parseFloat(pos.coords.longitude.toFixed(6));
            const acc  = Math.round(pos.coords.accuracy);
            const peso = (typeof PesoTotal !== 'undefined') ? PesoTotal : 0;
            const ts   = Math.floor(Date.now() / 1000);

            _showFbResponse('Guardando...', true);
            _initFirebase();

            const path = 'trips/' + _fbKey(mat) + '/' + _fbKey(alb) + '/track/' + ts;
            _fbDb.ref(path).set({ lat, lng, acc, w: parseFloat(peso), ts })
                .then(() => {
                    console.log("Pesada registrada:", { mat, alb, lat, lng, peso, ts });
                    _showFbResponse('✓ Registrado: ' + parseFloat(peso).toLocaleString() + ' kg · ±' + acc + ' m', true);
                })
                .catch(err => {
                    console.error('Firebase error:', err);
                    _showFbResponse('✗ Error al guardar: ' + err.message, false);
                });
        },
        function(err) {
            console.error('GPS error:', err);
            const msgs = {
                1: 'Permiso GPS denegado',
                2: 'Posición no disponible',
                3: 'Tiempo de espera GPS agotado'
            };
            _showFbResponse('✗ ' + (msgs[err.code] || err.message), false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
}
