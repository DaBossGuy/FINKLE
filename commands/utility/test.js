const { SlashCommandBuilder, MessageFlags, TextDisplayBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, ComponentType, Message } = require('discord.js');

module.exports = {
	data: new SlashCommandBuilder().setName('test').setDescription('Test command to test things that need testing.'),
	async execute(interaction) {
        const gonktext = new TextDisplayBuilder(
            {content: "Select a stock, chud",
            
            }
        )
        const stockselectmenu = new StringSelectMenuBuilder()
    .setCustomId('stock_selector')
    .setPlaceholder('Select a stock') 
    .addOptions([
        {
            label: 'Doug Bucks',
            value: 'dougbuckv',
        }, 
        {
            label: 'FinkleToken',
            value: 'finkletoken'
        }
    ]);
        
        const minusonestockbutton = new ButtonBuilder()
        .setCustomId('minus_one_stock')
        .setLabel('-1')
        .setStyle(ButtonStyle.Primary)
    
        const plusonestockbutton = new ButtonBuilder()
        .setCustomId('plus_one_stock')
        .setLabel('+1')
        .setStyle(ButtonStyle.Primary)
        const plusfivestockbutton = new ButtonBuilder()
        .setCustomId('plus_five_stock')
        .setLabel('+5')
        .setStyle(ButtonStyle.Primary)
        const customamountstockbutton = new ButtonBuilder()
        .setCustomId('custom_amount_stock')
        .setLabel('Amt.')
        .setStyle(ButtonStyle.Secondary)
        const buystockbutton = new ButtonBuilder()
        .setCustomId('buy_stock')
        .setLabel('Buy')
        .setStyle(ButtonStyle.Success)

        const row = new ActionRowBuilder().addComponents(stockselectmenu)
        const row2 = new ActionRowBuilder().addComponents(minusonestockbutton, customamountstockbutton, plusonestockbutton, plusfivestockbutton, buystockbutton)
		
		const stockselectreply = await interaction.reply({
			flags: MessageFlags.IsComponentsV2,
            components: [gonktext, row, row2],
            withResponse: true
    });
        //console.log('THIS IS IT', stockselectreply.resource.message, 'ENDER')
        const filter = (componentinteraction) => componentinteraction.customId === 'stock_selector' && componentinteraction.user.id === interaction.user.id
        
        try {const selectedstockinteraction = await stockselectreply.resource.message.awaitMessageComponent({
            filter,
            componentType: ComponentType.StringSelect,
            time: 5_000
            })
            const selectedstocktext = new TextDisplayBuilder({content:`you selected ${selectedstockinteraction.values}`})
            await interaction.followUp({
                flags: MessageFlags.IsComponentsV2,
                components: [selectedstocktext]
            })
            try {await selectedstockinteraction.update({components: [selectedstocktext]})}
            catch (error) {console.error(error)}
        } catch (error) {
            await interaction.followUp({content: 'you are a chud'})
        }
        
	},
};