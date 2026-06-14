const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");
const P = require("pino");

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("auth");

  const sock = makeWASocket({
    auth: state,
    logger: P({ level: "silent" })
  });

  sock.ev.on("creds.update", saveCreds);

  console.log("🤖 JOMS AI is starting...");

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message) return;

    const jid = msg.key.remoteJid;

    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      "";

    // ignore non-commands
    if (!text.startsWith(".")) return;

    const command = text.split(" ")[0];

    // TEST COMMAND 1
    if (command === ".ping") {
      await sock.sendMessage(jid, {
        text: "🏓 Pong from JOMS AI"
      });
    }

    // TEST COMMAND 2
    if (command === ".menu") {
      await sock.sendMessage(jid, {
        text: `🤖 JOMS AI MENU

.ping - test bot
.menu - show menu`
      });
    }
  });
}

startBot();
