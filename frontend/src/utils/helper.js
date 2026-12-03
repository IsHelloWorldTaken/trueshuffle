const storeReset = (set, get) => {
  const blankCards = [
    { value: '0', suit: 'blank' },
    { value: '0', suit: 'blank' }
  ]

  // reset all but keep the credits
  set(() => ({
    player: { ...get().player, cards: blankCards, points: null, bet: null },
    dealer: { cards: blankCards, points: null },
    gameIsOn: false,
    doubleDownAllowed: true,
    winner: null,
    notification: null
  }))
}

const winnerNotification = (winner) => {
  const messages = {
    player: { message: 'You win!', color: 'green' },
    dealer: { message: 'Dealer wins', color: 'red' },
    push: { message: 'Push!', color: 'gray' }
  }

  return messages[winner]
}

export default { storeReset, winnerNotification }