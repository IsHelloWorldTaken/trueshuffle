const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const finishGame = (set, get, player, dealer, winner) => {
  set(() => ({
    player,
    dealer,
    winner,
    gameIsOn: false
  }))

  setTimeout(() => set(() => ({
    player: { ...get().player, cards: blankCards, points: 0, bet: 0 },
    dealer: { cards: blankCards, points: 0 },
    winner: null,
    doubleDownAllowed: true,
    hitAllowed: true
  })), 5000)
}

const storeReset = (set, get) => {
  set(() => ({
    player: { ...get().player, cards: blankCards, points: null, bet: null },
    dealer: { cards: blankCards, points: null },
    gameIsOn: false,
    doubleDownAllowed: true,
    winner: null,
  }))
}

export default { finishGame, storeReset }