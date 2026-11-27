import useCardStore from '../store'

const PlayerControls = () => {

  const gameIsOn = useCardStore(state => state.gameIsOn)
  const doubleDownAllowed = useCardStore(state => state.doubleDownAllowed)
  const startGame = useCardStore(state => state.actions.startGame)
  const stay = useCardStore(state => state.actions.stay)
  const hit = useCardStore(state => state.actions.hit)
  const doubleDown = useCardStore(state => state.actions.doubleDown)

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

  const handleBet = event => {
    event.preventDefault()

    const bet = event.target.bet.value
    startGame(bet)

    event.target.reset()
  }

  const betButton = (
    <div>
      <p>Place your bet</p>
      <form onSubmit={handleBet}>
        <input name='bet' type='number'/>
        <button className='playButton' >BET</button>
      </form>
    </div>
  )

  const gameControls = (
    <div>
      <button onClick={handleHit} className='playButton' >HIT</button>
      <button onClick={handleStay} className='playButton' >STAY</button>
      {doubleDownAllowed && <button onClick={handleDoubleDown} className='playButton' >DOUBLE DOWN</button>}
    </div>
  )

  return (
    <div>
      { !gameIsOn && betButton }
      { gameIsOn && gameControls }
    </div>
  )
}

export default PlayerControls