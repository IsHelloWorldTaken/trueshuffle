import Card from './Card'
import PlayerControls from './PlayerControls'
import useCardStore from '../cardStore'

const PlayerCards = () => {

  const { cards, points } = useCardStore(state => state.player)

  return (
    <div className='table'>
      {points && <p>You have: { points }</p>}

      <div className='cardsStyle'>
        {cards.map((card, index) => <Card key={index} cardObj={card} />)}
      </div>

      <PlayerControls />
    </div>
  )
}

export default PlayerCards