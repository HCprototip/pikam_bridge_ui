    // Ocultar botón BLE si no está disponible
    if (!navigator.bluetooth) {
        console.error('Web Bluetooth API no disponible en este navegador');
        document.getElementById("btn_connect_ble").style.display = "none";
        alert('Tu navegador no soporta Web Bluetooth. Por favor usa Chrome, Edge o Opera en Android/Windows/macOS.');
    }