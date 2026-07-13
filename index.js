const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const cron = require("node-cron");

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on("qr", qr => {
    qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
    console.log("✅ WhatsApp is Ready!");

    // Every day at 12:00 PM
    cron.schedule("00 1 * * *", async () => {

        console.log("⏰ Sending message...");

        const chat = await client.getChatById("120363427333170648@g.us");

        await chat.sendMessage("🤖 Hello everyone! attendance ko");

        console.log("✅ Message Sent Successfully!");

    });


    cron.schedule("02 1 * * *", async () => {

        console.log("⏰ Sending message...");

        const chat = await client.getChatById("120363427333170648@g.us");

        await chat.sendMessage("🤖 Hello everyone! attendance ko");

        console.log("✅ Message Sent Successfully!");

    });

});

client.initialize();
