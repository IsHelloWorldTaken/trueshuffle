import Card from './Card'
import PlayerControls from './PlayerControls'
import useCardStore from '../store'

const PlayerCards = () => {

  const cards = useCardStore(state => state.playerCards)

  return (
    <div className='table'>
      <div>Your cards</div>
      <div className='cardsStyle'>
        {cards.map((card, index) => <Card key={index} cardObj={card} />)}
      </div>
      <PlayerControls />
    </div>
  )
}

export default PlayerCards