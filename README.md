# PIKAM Bridge UI

🌐 Interfaz web para el sistema de pesaje BASCULA Pikam con conectividad BLE.

## Descripción

Esta interfaz web permite visualizar y controlar el sistema de pesaje a través de WebSockets o Bluetooth Low Energy (BLE). Incluye:

- 📊 Visualización en tiempo real de datos de peso
- 📡 Indicador de señal RSSI para conexión BLE
- ⚙️ Panel de configuración Tarvos (nodo, red, frecuencia)
- 📈 Gráficos de histórico
- 🖨️ Generación de tickets/albaranes
- 🚛 Visualización de distribución de carga (estiba)

## Uso

Accede directamente a: **https://hcprototip.github.io/pikam_bridge_ui/**

### Conexión

1. **Modo WiFi**: Conectar a la red WiFi del ESP32 y acceder a la IP local
2. **Modo BLE**: Usar botón "CONECTAR BLE" para Web Bluetooth API

## Características Técnicas

- HTML5 + CSS3 + Vanilla JavaScript
- Web Bluetooth API para BLE
- WebSocket para comunicación en tiempo real
- Chart.js para visualización gráfica
- Responsive design

## Repositorio Backend

El código del firmware ESP32 se encuentra en un repositorio privado independiente.

## Licencia

© 2025 HCprototip - Proyecto profesional
