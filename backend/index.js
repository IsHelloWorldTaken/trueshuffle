const express = require('express')
const helper = require('./utils/helper')

const app = express()
app.use(express.json())

let game = null
let player = null
let dealer = null

app.post('/api/initialize', (request, response) => {
  game = {
    deck: null,
    currentCardIndex: 0,
    holeCard: null,
    winner: null,
    drawCard() {
      const card = this.deck[this.currentCardIndex]
      this.currentCardIndex++
      return card
    },
  }

  player = {
    cards: [],
    points: null,
    credits: 1000,
    bet: null
  }

  dealer = {
    cards: [],
    points: null,
  }

  response.json({ credits: player.credits })
})

app.post('/api/start', (request, response) => {
  const bet = Number(request.body.bet)

  if (bet <= 0 || bet > player.credits) {
    return response.status(400).json({ error: 'invalid bet' })
  }

  player.bet = bet
  
  helper.setNewGame(game, player, dealer)
  helper.dealInitialCards(game, player, dealer)

  if (helper.checkBlackJack(player.cards)) {
    game.winner = 'player'
    player.credits += Math.floor(player.bet * 3 / 2)

    return response.json({ player, dealer, winner: game.winner })
  }

  response.json({ player, dealer })
})

app.post('/api/stay', (request, response) => {
  helper.revealHoleCard(game, dealer)
  helper.dealerHits(game, dealer)
  helper.getWinner(game, player, dealer)

  response.json({ 
    player,
    dealer,
    winner: game.winner,
  })
})

app.post('/api/hit', (request, response) => {
  player.cards.push(game.drawCard())
  player.points = helper.countPoints(player.cards)

  // if player busts
  if (player.points > 21) {
    helper.getWinner(game, player, dealer)

    return response.json({ player, winner: game.winner })
  }

  response.json({ player })
})

app.post('/api/doubledown', (request, response) => {
  player.bet *= 2
  player.cards.push(game.drawCard())
  player.points = helper.countPoints(player.cards)
  helper.revealHoleCard(game, dealer)
  helper.dealerHits(game, dealer)
  helper.getWinner(game, player, dealer)

  response.json({
    player,
    dealer,
    winner: game.winner,
  })
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})