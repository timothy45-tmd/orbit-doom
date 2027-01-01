const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

export default {
    name: 'testbutton',
    aliases: ['tb'],
    description: 'Send a single select list (iOS and Android)',
    run: async (context) => {
        const { client, m, prefix } = context;

        await client.sendMessage(m.chat, {
            text: 'Pick a command to run:',
            footer: 'orbit-doom',
            buttonText: 'Open List',
            sections: [{
                title: 'Bot Commands',
                rows: [
                    { title: 'Ping', description: 'Check bot response time', rowId: `${prefix}ping` },
                    { title: 'Alive', description: 'Confirm bot is running', rowId: `${prefix}alive` },
                    { title: 'Menu', description: 'Open the main menu', rowId: `${prefix}menu` }
                ]
            }]
        });
    }
};