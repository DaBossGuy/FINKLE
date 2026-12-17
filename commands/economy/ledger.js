const { SlashCommandBuilder, MessageFlags } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('ledger').setDescription('Shows stocks/coins and their prices.'),
	async execute(interaction) {
		// interaction.guild is the object representing the Guild in which the command was run
		await interaction.reply({
			content : `Dougbucks - $12/coin.`, flags : MessageFlags.Ephemeral,
    });
	},
};