import Card from './Card'
import PlayerControls from './PlayerControls'
import useCardStore from '../store'

const PlayerCards = () => {

  const cards = useCardStore(state => state.player.cards)
  const points = useCardStore(state => state.player.points)

  return (
    <div className='table'>
      <div>You have: {points}</div>
      <div className='cardsStyle'>
        {cards.map((card, index) => <Card key={index} cardObj={card} />)}
      </div>
      <PlayerControls />
    </div>
  )
}

export default PlayerCards