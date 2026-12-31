const Ownermiddleware = async (context, next) => {
    const { m, Owner } = context;

    if (!Owner) {
        return m.reply(`╭─❏ 「 Aᴄᴄᴇss Dᴇɴɪᴇᴅ」
〔❂〕 This command is for the owner only.\n【━━━━━━━━━━━━━━━】\n> ©powered by Fredi_Ezra`);
    }

    await next();
};

export default Ownermiddleware;
