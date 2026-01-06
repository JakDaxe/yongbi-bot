const {
    Client,
    GatewayIntentBits,
    SlashCommandBuilder,
    EmbedBuilder,
    ChannelType,
    PermissionFlagsBits,
    ActivityType
} = require('discord.js');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});



const commands = [
    new SlashCommandBuilder()
        .setName('sendembed')
        .setDescription('Send an embed to a chosen channel')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption(option =>
            option.setName('channel')
                .setDescription('The channel to send the embed to')
                .setRequired(true)
                .addChannelTypes(ChannelType.GuildText))
        .addStringOption(option =>
            option.setName('title')
                .setDescription('The title of the embed')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('description')
                .setDescription('The description of the embed')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('image')
                .setDescription('URL of the image to display in the embed')
                .setRequired(true))
];


client.once('ready', async () => {
    console.log(`Logged in as ${client.user.tag}`);

    // mudar a presence
    client.user.setPresence({
        activities: [{
            name: 'coming 2026', 
            type: ActivityType.Watching
        }],
        status: 'online'
    });
    console.log('Presence set');

    try {
        await client.application.commands.set(commands);
        console.log('Slash commands registered globally (admin-restricted).');
    } catch (error) {
        console.error('Error registering commands:', error);
    }
});


client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'sendembed') {
      
        if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
            await interaction.reply({ content: 'This command is restricted to administrators.', ephemeral: true });
            return;
        }

        const targetChannel = interaction.options.getChannel('channel');
        const title = interaction.options.getString('title');
        const description = interaction.options.getString('description');
        const imageUrl = interaction.options.getString('image');

        const embed = new EmbedBuilder()
            .setTitle(title)
            .setDescription(description)
            .setImage(imageUrl)
            .setColor(0x0099FF)
            .setTimestamp();

        try {
            await targetChannel.send({ embeds: [embed] });
            await interaction.reply({ content: `Embed successfully sent to ${targetChannel}!`, ephemeral: true });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'Failed to send the embed. Ensure the bot has permission to send messages and embeds in the target channel.', ephemeral: true });
        }
    }
});

client.login(token);