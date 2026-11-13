const express = require('express')
const createDeck = require('./utils/shuffle')

const app = express()
let deck = []
let currentCard = 0

app.get('/', (request, response) => {
  response.send('<p>hello world</p>')
})

app.get('/api/deck', (request, response) => {
  response.json(deck)
})

app.post('/api/start', (request, response) => {
  deck = createDeck()
  currentCard = 0
  response.status(204).end()
})

app.get('/api/next', (request, response) => {
  response.json(deck[currentCard])
  currentCard++
})


const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})