import Card from './Card'
import useCardStore from '../store'

const DealerCards = () => {

  const cards = useCardStore(state => state.dealerCards)

  return (
    <div className='table'>
      <div className='cardsStyle'>
        {cards.map((card, index) => <Card key={ index } cardObj={ card } />)}
      </div>
      <p>Dealer has: 228</p>
    </div>
  )
}

export default DealerCards