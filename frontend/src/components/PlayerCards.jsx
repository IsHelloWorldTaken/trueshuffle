import Card from './Card'
import PlayerControls from './PlayerControls'
import usePlayerStore from '../playerStore'

const PlayerCards = () => {

  const cards = usePlayerStore(state => state.cards)
  // console.log(cards)

  return (
    <div className='table'>
      <div>Your cards</div>
      <div className='cardsStyle'>
        {cards.map((n, i) => <Card key={i} />)}
      </div>
      <PlayerControls />
    </div>
  )
}

export default PlayerCards