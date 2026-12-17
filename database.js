const { Keyv } = require('keyv')
const { KeyvSqlite } = require('@keyv/sqlite')

const store = new KeyvSqlite('sqlite://economy.sqlite')

const balances = new Keyv({store: store})

balances.on('error', err => console.error('KEYV ERROR', err))


module.exports = { balances }