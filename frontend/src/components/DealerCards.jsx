import Card from './Card'

const DealerCards = () => {

  const cards = [
    { value: '5', suit: 'spades' },
    { value: '0', suit: 'back' }
  ]

  return (
    <div className='table'>
      <div className='cardsStyle'>
        <Card cardObj={cards[0]} />
        <Card cardObj={cards[1]} />
      </div>
      <p>Dealer has: 228</p>
    </div>
  )
}

export default DealerCards