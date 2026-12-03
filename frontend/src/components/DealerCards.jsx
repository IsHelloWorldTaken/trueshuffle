import Card from './Card'
import useCardStore from '../cardStore'

const DealerCards = () => {

  const cards = useCardStore(state => state.dealer.cards)
  const points = useCardStore(state => state.dealer.points)

  return (
    <div className='table'>
      <div className='cardsStyle'>
        {cards.map((card, index) => <Card key={ index } cardObj={ card } />)}
      </div>

      {points && <p>Dealer has: { points }</p>}
    </div>
  )
}

export default DealerCards