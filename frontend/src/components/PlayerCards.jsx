import Card from './Card'
import PlayerControls from './PlayerControls'
import usePlayerStore from '../playerStore'

const PlayerCards = () => {

  const cards = usePlayerStore(state => state.cards)
  console.log(cards)
  // const renderCards = cards.map((n, i) => <Card key={i} />)

  const styleOptions = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: '35vh'
  }

  const cardsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px'
  }

  return (
    <div style={styleOptions}>
      <div>Your cards</div>
      <div style={cardsStyle}>
        {cards.map((n, i) => <Card key={i} />)}
      </div>
      <PlayerControls />
    </div>
  )
}

export default PlayerCards