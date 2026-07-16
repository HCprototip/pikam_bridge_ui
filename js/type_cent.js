
console.log("-EXE type_cent");
    
var TC;   // Contendrá los datosdel JSON typeCent
var xhttp = new XMLHttpRequest();

/// CARGA tipyeCent
function TypeCent(n){
    str = "TC/type_cent_" + n + ".json"
    console.log("TypeCent " + str)  
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            TC = JSON.parse(xhttp.responseText);
            DibujaFrame(0);
        }
    }
    xhttp.open("GET", str, true);
    xhttp.send();
    type_cent = n;
}
function Etype(type){
    DibujaFrame(type);
    eType = type;
}
function ActualizaFrame(frame_tipo){
    
}
function DibujaFrame(type){
    // Si tiene imagen, empezaremos cargandola, nos marcará el tamaño/relacion para la posicion de los elementos
    var I = document.getElementById("I_image");
    I.onload = function() {
        waitForImageMeasures(I, function(coords) {
            setTimeout(function() { I_Image_OK(type); }, 500);
        });
    }
    I.src = TC.type_visu[type].img;
    mode_visu = type;
}

// Espera hasta que la imagen tenga medidas válidas antes de continuar
function waitForImageMeasures(img, callback, maxTries = 30, interval = 200) {
    let tries = 0;
    function check() {
        const rect = img.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            callback(rect);
        } else if (tries < maxTries) {
            tries++;
            setTimeout(check, interval);
        } else {
            console.warn("waitForImageMeasures: No se pudo obtener medidas válidas");
            callback(rect); // Devuelve lo que haya aunque sea 0
        }
    }
    check();
}
function I_Image_OK(cent) {
    console.log("I_Image_OK");
    let C = TC.type_visu[cent];
    document.getElementById("I_title").innerHTML = C.titol;
    document.getElementById("items").innerHTML = "";

    // Fase 1: crear y añadir todos los items al DOM (sin posicionar)
    for (let o in TC.type_visu[cent].items){
        let obj = TC.type_visu[cent].items[o];
        let tag = document.createElement('div');
        tag.innerHTML = "";
        tag.style.display = "block";
        var itemID = obj.id != undefined? obj.id : "item" + String(obj.data);
        switch (obj.tipo) {
            case "total":
                tag = document.getElementById("total_dummy").cloneNode(true);
                tag.firstElementChild.firstElementChild.id = itemID;
                tag.childNodes[3].childNodes[3].innerHTML = "TOTAL";
            break;
            case "neto":
                tag = document.getElementById("total_dummy").cloneNode(true);
                tag.firstElementChild.firstElementChild.id = itemID;
                tag.childNodes[3].childNodes[3].innerHTML = "NETO";
            break;
            case "disp":
                tag = document.getElementById("I_dis_7seg_dummy").cloneNode(true);
                tag.style.display = "block";
                if (obj.texto != undefined){
                    tag.childNodes[3].innerHTML = obj.texto;
                } else {
                    tag.childNodes[3].innerHTML = "";
                }
                tag.childNodes[5].id = itemID;
                let num = tag.children[0];
                if (obj.n != undefined) {
                    num.innerHTML = obj.n;
                    num.style.display = "block";
                } else {
                    num.style.display = "none";
                }
            break;
            case "Estiba":
                tag = document.getElementById("EstibaFixed").cloneNode(true);
            break;
            case "graf":
                tag = document.getElementById("Chart_dummy").cloneNode(true);
                tag.firstElementChild.id = itemID;
            break;
        }
        document.getElementById("items").appendChild(tag);
        tag.style.color = obj.color;
        if (obj.medida != undefined) tag.style.transform = "scale("+ obj.medida + ")";
        tag.style.position = "absolute";
        if (obj.tipo == "graf"){
            Graf(itemID, obj.dataSet, obj.color);
        }
    }

    // Fase 2: posicionar todos los items de una sola vez
    ReposicionaItems(cent);
}

// Solo recalcula posiciones de los items ya creados (sin reconstruir el DOM)
function ReposicionaItems(cent) {
    let coords = document.getElementById("I_image").getBoundingClientRect();
    let itemsEl = document.getElementById("items");
    let itemsOrigin = itemsEl.getBoundingClientRect();
    let imgLeft = coords.left - itemsOrigin.left;
    let imgTop  = coords.top  - itemsOrigin.top;
    // console.log("ReposicionaItems h:", coords.height.toFixed(2), "w:", coords.width.toFixed(2));

    let items = TC.type_visu[cent].items;
    let tags  = itemsEl.children;
    for (let i = 0; i < tags.length; i++) {
        let obj = items[i];
        let tag = tags[i];
        let tagRect = tag.getBoundingClientRect();
        tag.style.left = imgLeft + coords.width/100*obj.posX  - tagRect.width/2  + "px";
        tag.style.top  = imgTop  + coords.height/100*obj.posY - tagRect.height/2 + "px";
    }
}