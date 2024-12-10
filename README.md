# Proyecto Microfrontend

## Descripción General

Este repositorio contiene un microfrontend diseñado para integrarse en una arquitectura basada en microfrontends. Sigue las instrucciones a continuación para configurar y ejecutar este microfrontend dentro del shell.

## Requisitos Previos

Asegúrate de tener instaladas las siguientes herramientas en tu sistema:

- **Node.js** (se recomienda la versión 16.x o superior)
- **npm** (se recomienda la versión 7.x o superior)

## Configuración

1. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución en Desarrollo

1. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Accede al microfrontend en tu navegador utilizando la URL proporcionada (por ejemplo, `http://localhost:3001/`).

3. Asegúrate de que el shell esté configurado para cargar este microfrontend en su arquitectura. Esto puede incluir configurar una URL base en el archivo de configuración del shell o en los manifiestos de microfrontends.

## Construcción para Producción

1. Genera los assets optimizados para producción:
   ```bash
   npm run build
   ```

2. Los archivos generados estarán en el directorio `dist`. Estos pueden ser desplegados en un servidor o CDN según las necesidades del proyecto.

## Notas de Integración

- Este microfrontend debe ser cargado dinámicamente por el shell. Asegúrate de que la configuración del shell incluya la URL donde está desplegado este microfrontend.
- Utiliza servicios compartidos o APIs para la comunicación entre el shell y otros microfrontends, si es necesario.

## Previsualización de la Construcción en Producción

1. Prueba la construcción de producción localmente:
   ```bash
   npm run preview
   ```

2. Accede al microfrontend optimizado utilizando la URL proporcionada.
