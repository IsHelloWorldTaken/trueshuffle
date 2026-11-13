const clubs = [
  { value: 'A', suit: 'clubs' },
  { value: 'K', suit: 'clubs' },
  { value: 'Q', suit: 'clubs' },
  { value: 'J', suit: 'clubs' },
  { value: '10', suit: 'clubs' },
  { value: '9', suit: 'clubs' },
  { value: '8', suit: 'clubs' },
  { value: '7', suit: 'clubs' },
  { value: '6', suit: 'clubs' },
  { value: '5', suit: 'clubs' },
  { value: '4', suit: 'clubs' },
  { value: '3', suit: 'clubs' },
  { value: '2', suit: 'clubs' }
]

const diamonds = [
  { value: 'A', suit: 'diamonds' },
  { value: 'K', suit: 'diamonds' },
  { value: 'Q', suit: 'diamonds' },
  { value: 'J', suit: 'diamonds' },
  { value: '10', suit: 'diamonds' },
  { value: '9', suit: 'diamonds' },
  { value: '8', suit: 'diamonds' },
  { value: '7', suit: 'diamonds' },
  { value: '6', suit: 'diamonds' },
  { value: '5', suit: 'diamonds' },
  { value: '4', suit: 'diamonds' },
  { value: '3', suit: 'diamonds' },
  { value: '2', suit: 'diamonds' }
]

const hearts = [
  { value: 'A', suit: 'hearts' },
  { value: 'K', suit: 'hearts' },
  { value: 'Q', suit: 'hearts' },
  { value: 'J', suit: 'hearts' },
  { value: '10', suit: 'hearts' },
  { value: '9', suit: 'hearts' },
  { value: '8', suit: 'hearts' },
  { value: '7', suit: 'hearts' },
  { value: '6', suit: 'hearts' },
  { value: '5', suit: 'hearts' },
  { value: '4', suit: 'hearts' },
  { value: '3', suit: 'hearts' },
  { value: '2', suit: 'hearts' }
]

const spades = [
  { value: 'A', suit: 'spades' },
  { value: 'K', suit: 'spades' },
  { value: 'Q', suit: 'spades' },
  { value: 'J', suit: 'spades' },
  { value: '10', suit: 'spades' },
  { value: '9', suit: 'spades' },
  { value: '8', suit: 'spades' },
  { value: '7', suit: 'spades' },
  { value: '6', suit: 'spades' },
  { value: '5', suit: 'spades' },
  { value: '4', suit: 'spades' },
  { value: '3', suit: 'spades' },
  { value: '2', suit: 'spades' }
]

const deck = [ ...clubs, ...diamonds, ...hearts, ...spades ]

const shuffle = (deck) => {
  let currentIndex = deck.length

  while (currentIndex != 0) {
    const randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex--

    const temp = deck[currentIndex]
    deck[currentIndex] = deck[randomIndex]
    deck[randomIndex] = temp
  }

  return deck
}

const createDeck = () => shuffle(deck)

module.exports = createDeck
