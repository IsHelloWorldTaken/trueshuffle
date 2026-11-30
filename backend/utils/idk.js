const cards = [
  { value: 'Q', suit: 'spades' },
  { value: 'A', suit: 'hearts' },
]

// console.log('original: ', cards)

const isNumber = (str) => !isNaN(str)

  const countPoints = (cards) => {
    let points = 0
    let aces = 0

    for (let i = 0; i < cards.length; i++) {
      const cardValue = cards[i].value

      if (isNumber(cardValue)) {
        points += Number(cardValue)

      } else if (cardValue === 'A') {
        aces++

      } else {
        points += 10
      }
    }

    if (aces) {
      for (let i = 0; i < aces; i++) {
        (21 - points) >= 11
          ? points += 11
          : points++
      }
    }

    return points
  }


// console.log(countPoints(cards))

const trySwitch = foo => {
  switch (foo) {
    case 'asd':
      console.log('asd')
      break
    case 'qwe':
      console.log('qwe')
  }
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

const bet = 100
const payout = Math.floor(bet * 3 / 2)
console.log(payout)