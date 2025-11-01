import express from 'express';
import qrcode from 'qrcode-terminal';
import { Client, LocalAuth, Buttons } from 'whatsapp-web.js';

const PORT = process.env.PORT || 3000;
const app = express();

// Inicializar cliente de WhatsApp con sesión persistente en ./session
const client = new Client({
  authStrategy: new LocalAuth({ dataPath: './session' }),
  puppeteer: {
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--single-process',
      '--disable-gpu'
    ]
  }
});

client.on('qr', (qr) => {
  console.log('QR RECIBIDO - escanea esto con tu WhatsApp:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('🤖 Bot Xcode conectado y listo.');
});

client.on('auth_failure', (msg) => {
  console.error('Fallo de autenticación:', msg);
});

client.on('disconnected', (reason) => {
  console.warn('Cliente desconectado:', reason);
});

// Lógica de mensajes con botones interactivos
client.on('message', async (msg) => {
  try {
    const text = (msg.body || '').toLowerCase();

    if (text.includes('hola') || text.includes('buenas') || text.includes('inicio')) {
      const botones = new Buttons(
        "👋 ¡Bienvenido a *Xcode*! 🚀\n\nSoy tu asistente virtual.\nSelecciona una opción:",
        [
          { body: "💻 Servicios" },
          { body: "💰 Precios" },
          { body: "📞 Asesor" }
        ],
        "Xcode - Programación y Diseño",
        "Elige una opción:"
      );
      await msg.reply(botones);
      return;
    }

    if (text.includes('servicio') || text.includes('💻 servicios') || text === '💻 servicios') {
      await msg.reply(`🧠 *Servicios de Xcode:*\n\n- 💻 Desarrollo de páginas web\n- 📱 Aplicaciones móviles\n- 🎨 Diseño UX/UI y branding\n- 🤖 Bots y automatizaciones\n- 📈 Marketing digital`);
      return;
    }

    if (text.includes('precio') || text.includes('💰 precios') || text === '💰 precios') {
      await msg.reply(`💰 *Precios base:*\n\n🌐 Página web básica: *$100 USD*\n🎨 Logotipo profesional: *$10 USD*\n🤖 Bot personalizado: *$10 USD*\n📱 App móvil (estimado): desde *$50 USD*\n📈 Marketing digital: *Desde $50 USD/mes*\n\nLos precios finales dependen del alcance del proyecto.`);
      return;
    }

    if (text.includes('asesor') || text.includes('contacto') || text === '📞 asesor') {
      await msg.reply(`📞 Un asesor de *Xcode* te contactará pronto.\nTambién puedes escribirnos a: *nexcodesoporte@gmail.com*`);
      return;
    }

    // fallback
    await msg.reply("No entendí 🤖. Escribe *hola* para mostrar el menú de opciones.");
  } catch (err) {
    console.error('Error procesando mensaje:', err);
  }
});

// Iniciar cliente y servidor HTTP
(async () => {
  await client.initialize();

  // Ruta de salud para Render / Uptime monitors
  app.get('/', (req, res) => {
    res.send('Xcode WhatsApp Bot - activo');
  });

  app.listen(PORT, () => {
    console.log(`Servidor web escuchando en puerto ${PORT}`);
  });
})();
