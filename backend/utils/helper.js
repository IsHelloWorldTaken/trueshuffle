const createDeck = require('./shuffle')


const isNumber = (str) => !isNaN(str)

const countPoints = (cards) => {
  let points = 0
  let ace = false

  for (let i = 0; i < cards.length; i++) {
    const cardValue = cards[i].value

    if (isNumber(cardValue)) {
      points += Number(cardValue)

    } else if (cardValue === 'A') {
      points += 1
      ace = true

    } else {
      points += 10
    }
  }

  if (ace && points + 10 <= 21) {
    points += 10
  }

  return points
}

const dealInitialCards = (game, player, dealer) => {
  player.cards = [ game.drawCard() ]
  dealer.cards = [ game.drawCard() ]
  player.cards.push(game.drawCard())
  game.holeCard = game.drawCard()
  dealer.cards.push({ value: '0', suit: 'back' })
  player.points = countPoints(player.cards)
}

const revealHoleCard = (game, dealer) => {
  dealer.cards[1] = game.holeCard
  game.holeCard = null
  dealer.points = countPoints(dealer.cards)
}

const getWinner = (game, player, dealer) => {
  
  const setWinner = (result) => {
    game.winner = result

    switch (result) {
      case 'dealer':
        player.credits -= player.bet
        player.bet = null
        break
        
      case 'player':
        player.credits += player.bet
        player.bet = null
        break
        
      case 'push':
        player.bet = null
    }
  }

  if (player.points > 21) {
    setWinner('dealer')

  } else if (dealer.points > 21) {
    setWinner('player')

  } else if (player.points > dealer.points) {
    setWinner('player')

  } else if (player.points < dealer.points) {
    setWinner('dealer')

  } else {
    setWinner('push')
  }
}

const dealerHits = (game, dealer) => {
  while (dealer.points <= 16) {
    dealer.cards.push(game.drawCard())
    dealer.points = countPoints(dealer.cards)
  }
}

const setNewGame = (game, player, dealer) => {
  game.deck = createDeck()
  game.currentCardIndex = 0
  game.holeCard = null
  game.winner = null

  player.cards = []
  player.points = null

  dealer.cards = []
  dealer.points = null
}

const checkBlackJack = (cards) => {
  const points = countPoints(cards)

  const enoughPoints = points === 21 ? true : false
  let ace = false
  let face = false

  for (let i = 0; i < cards.length; i++) {
    if (cards[i].value === 'A') {
      ace = true
    } else if (!isNumber(cards[i].value)) {
      face = true
    }
  }

  if (ace && face && enoughPoints) {
    return true
  } else {
    return false
  }
}

module.exports = {
  dealInitialCards,
  countPoints,
  revealHoleCard,
  getWinner,
  dealerHits,
  setNewGame,
  checkBlackJack
}