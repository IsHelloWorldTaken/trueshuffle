const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const storeReset = (set, get) => {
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
    player: { message: 'You win!', style: { color: 'green' } },
    dealer: { message: 'Dealer wins', style: { color: 'red' } },
    push: { message: 'Push!', style: { color: 'gray' } }
  }

  return messages[winner]
}

const finishGame = (set, get, player, winner, dealer = null) => {
  set(() => ({
    player,
    dealer: dealer ? dealer : get().dealer,
    winner,
    gameIsOn: false,
    notification: winnerNotification(winner),
  }))

  setTimeout(() => storeReset(set, get), 5000)
}

export default { blankCards, storeReset, winnerNotification, finishGame }