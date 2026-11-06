import Card from './Card'
import PlayerControls from './PlayerControls'

const PlayerCards = () => {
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
        <Card />
        <Card />
      </div>
      <PlayerControls />
    </div>
  )
}

export default PlayerCards