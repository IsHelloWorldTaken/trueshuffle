const express = require('express')
const createDeck = require('./utils/shuffle')

const app = express()
app.use(express.json())

let deck = []
let currentCard = 0
let hiddenCard = {}

app.get('/', (request, response) => {
  response.send('<p>hello world</p>')
})

app.post('/api/start', (request, response) => {
  deck = createDeck()
  currentCard = 0
  hiddenCard = {}
  response.status(204).end()
})

app.get('/api/deck', (request, response) => {
  response.json(deck)
})

app.post('/api/next', (request, response) => {
  const amount = request.body.amount || 1
  const cards = []

  for (let i = 0; i < amount; i++) {
    cards.push(deck[currentCard])
    currentCard++
  }

  if (request.body.dealer) {
    hiddenCard = cards[1]
    cards[1] = { value: '0', suit: 'back' }
  }

  response.json(cards)
})

app.get('/api/reveal', (request, response) => {
  response.json(hiddenCard)
})


const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})