# API Test Automation Framework | RESTful-Booker

![Playwright](https://img.shields.io/badge/Playwright-QA-blue?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)
![CI/CD](https://img.shields.io/badge/GitHub_Actions-Success-success?logo=github-actions)

Framework de pruebas End-to-End (E2E) para Backend, diseñado para probar el ciclo de vida completo de la API pública [RESTful-Booker](https://restful-booker.herokuapp.com/). 

Este proyecto demuestra la implementación de arquitectura escalable para pruebas de software sin interfaz gráfica, logrando ejecuciones en milisegundos.

## Arquitectura y Patrones de Diseño

* **API Client Pattern:** La lógica de comunicación HTTP (rutas, cabeceras, tokens) está encapsulada en la clase `BookingClient`, separando completamente la interacción de red de las aserciones de negocio.
* **Data-Driven Testing (DDT):** Inyección dinámica de datos a través de archivos `.json` para ejecutar múltiples ciclos de prueba (`POST`, `GET`, `DELETE`) en una sola ráfaga.
* **Gestión de Estado y Limpieza:** Cada test es atómico. El framework captura dinámicamente el `bookingid` generado y ejecuta una petición `DELETE` autenticada al finalizar, garantizando que la base de datos quede impecable.
* **Seguridad (Zero-Trust):** Uso estricto de variables de entorno (`.env`) y GitHub Secrets. Ninguna credencial o URL base está "quemada" (hardcoded) en el repositorio.
* **CI/CD:** Pipeline integrado en GitHub Actions que ejecuta la suite completa en contenedores de Ubuntu ante cada `push` o `pull_request` a la rama `main`.

## 📂 Estructura del Proyecto

```text
├── api/
│   └── BookingClient.ts      # Motor de peticiones HTTP encapsulado
├── data/
│   └── reservas.json         # Base de datos de prueba para DDT
├── tests/
│   └── reservas.spec.ts      # Archivo maestro de pruebas y aserciones
├── .github/workflows/
│   └── api-tests.yml         # Pipeline de Integración Continua
├── playwright.config.ts      # Orquestador y configuración base
└── .env.example              # Plantilla de bóveda de seguridad
```

## ⚙️ Configuración Local
* Clonar este repositorio.
* Instala las dependencias:

```bash
    npm install
```

* Configurar boveda de seguridad:
    * crear archivo .env
    * Agregar las variables:
    ```bash
    API_BASE_URL=https://restful-booker.herokuapp.com
    ADMIN_TOKEN=Basic YWRtaW46cGFzc3dvcmQxMjM=
    ```

# Ejecución

* lanzar todas las pruebas:
```bash
    npx playwright test
```
* Para ver el reporte HTML detallado de las peticiones:
```bash
    npx playwright show-report
```