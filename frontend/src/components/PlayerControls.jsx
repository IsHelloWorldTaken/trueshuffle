import useCardStore from '../store'

const PlayerControls = () => {

  const gameIsOn = useCardStore(state => state.gameIsOn)
  const startGame = useCardStore(state => state.actions.startGame)

  const handleStart = event => {
    event.preventDefault()
    startGame()
  }

  const startButton = (
    <div>
      <button onClick={handleStart} >START</button>
    </div>
  )

  const gameControls = (
    <div>
      <button className='playButton' >HIT</button>
      <button className='playButton'>STAY</button>
      <button className='playButton'>DOUBLE DOWN</button>
    </div>
  )

  return (
    <div>
      { !gameIsOn && startButton }
      { gameIsOn && gameControls }
    </div>
  )
}

export default PlayerControls