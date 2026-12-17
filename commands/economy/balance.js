const { SlashCommandBuilder, MessageFlags, ActionRowBuilder, EmbedBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { Keyv } = require('keyv')
const { balances } = require('../../database.js')
module.exports = {
	data: new SlashCommandBuilder().setName('balance').setDescription('Shows your balance.'),
	async execute(interaction) {
		// interaction.guild is the object representing the Guild in which the command was run
		const userId = interaction.user.id
        
        const userBalance = (await balances.get(userId)) || 0;


        const balanceEmbed = new EmbedBuilder()
            .setTitle('Balance')
            .setDescription(`**${interaction.user.username}**, you currently have **${userBalance} dollars**.`)
            .setColor('Gold') // Can be a hex code like '#FFD700'
            .setFooter({ text: 'F.I.N.K.L.E. Economy Module' })
            .setTimestamp();
        
        const workButton = new ButtonBuilder()
            .setCustomId('work_button') // The unique ID we use to recognize this button later
            .setLabel('Work')
            .setStyle(ButtonStyle.Primary) // Success = Green, Primary = Blurple, Danger = Red
            .setEmoji('🥵');

        // --- CREATE THE ACTION ROW ---
        // Buttons cannot be sent directly; they MUST be inside an ActionRow
        const row = new ActionRowBuilder()
            .addComponents(workButton);
        
        
        
        
        
        await interaction.reply({ 
            embeds: [balanceEmbed], 
            components: [row],
            flags : MessageFlags.Ephemeral,
        });
	},
};