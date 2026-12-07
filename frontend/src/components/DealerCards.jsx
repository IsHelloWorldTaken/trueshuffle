import Card from './Card'
import useCardStore from '../cardStore'

const DealerCards = () => {

  const { cards, points } = useCardStore(state => state.dealer)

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