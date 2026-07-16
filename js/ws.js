console.log("-EXE ws");
function OpenWebsocket() {
    //let params = new URLSearchParams(location.search);
    if ("%IP%".includes(".")) {
        ws = new WebSocket("ws://%IP%/ws");
    } else {
        ws = new WebSocket("ws://192.168.0.90/ws");
    }
    ws.onopen = function() {
        console.log("Connectat");
        EstatConn(true);
        EnviaDatos();
    }
    ws.onmessage = function(evt) {
        Reset_msg_tOUT();
        Rebut(evt.data);
        if (!connectat) EstatConn(true); // per si ha indicat "sin conexion " nomes per msgOUT  // despres de procesar pq aprofita 'connectat' a Rebut x si retorna de 'sin datos'
    }
    ws.onclose = function() {
        console.log("TANCAT");
        if (navigator.onLine) OpenWebsocket();
        //EstatConn(false);
        //t_reconnect = setInterval(Reload, 5000);
        //OpenWebsocket();
    };
    // ws.onerror = function() {
    //     console.log("ERROR WS");
    //     OpenWebsocket();
    // }
}
function OpenFullscreen() {
    console.log("Fullscreen");
    //if ("%IP%".includes("I")) return; ///////////// POTSER FER UN BOOL DEBUG
    var elem = document.documentElement;
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { /* Safari */
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { /* IE11 */
        elem.msRequestFullscreen();
    }
}