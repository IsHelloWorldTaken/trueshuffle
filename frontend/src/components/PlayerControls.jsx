import useCardStore from '../cardStore'
import { useStoreActions } from '../cardStore'
import PlaceBet from './PlaceBet'

const PlayerControls = () => {
  // game state
  const gameIsOn = useCardStore(state => state.gameIsOn)
  const doubleDownAllowed = useCardStore(state => state.doubleDownAllowed)
  const winner = useCardStore(state => state.winner)

  // game controls
  const { stay, hit, doubleDown } = useStoreActions()

  // event handlers
  const handleStay = event => {
    event.preventDefault()
    stay()
  }

  const handleHit = event => {
    event.preventDefault()
    hit()
  }

  const handleDoubleDown = event => {
    event.preventDefault()
    doubleDown()
  }

  const gameControls = (
    <div>
      <button onClick={handleHit} className='playButton' >HIT</button>
      <button onClick={handleStay} className='playButton' >STAY</button>
      {doubleDownAllowed && <button onClick={handleDoubleDown} className='playButton' >DOUBLE DOWN</button>}
    </div>
  )

  return (
    <div>
      {/* Player cannot place a bet while the game is started and during win/lose status */}
      { !gameIsOn && !winner && <PlaceBet /> }
      { gameIsOn && gameControls }
    </div>
  )
}

export default PlayerControls