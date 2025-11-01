# Xcode WhatsApp Bot — Ready for Render

Este proyecto contiene un bot de WhatsApp simple para **Xcode** usando `whatsapp-web.js` y preparado para desplegar en Render.com.

## Características
- Menú interactivo con botones (Servicios, Precios, Asesor)
- Persistencia de sesión en `./session` usando `LocalAuth`
- Servidor HTTP simple (ruta `/`) para que Render detecte el servicio

## Cómo desplegar en Render
1. Crea un repo en GitHub y sube este proyecto.
2. En Render: New → Web Service → conecta tu repo.
3. Branch: `main` (o la que uses).
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Env var: Render asignará `PORT` automáticamente.

## Importante sobre la sesión
- La carpeta `./session` contiene los datos de sesión (cookies, credenciales). Mantenerla asegura no tener que escanear el QR continuamente.
- Render puede reiniciar la instancia. Para persistencia robusta considera montar un disco persistente o usar un almacenamiento externo.
- **No** subas tus secretos ni tokens a repositorios públicos.

## Ejecución local (para pruebas)
```bash
npm install
npm start
```
Escanea el QR que aparecerá en la consola la primera vez.

## Personaliza
Edita `index.js` para cambiar mensajes, precios o servicios.

