import { useState } from 'react'
import BetButton from './BetButton'
import useCardStore from '../cardStore'

const PlaceBet = () => {
  const [ bet, setBet ] = useState(0)

  const startGame = useCardStore(state => state.actions.startGame)
  const credits = useCardStore(state => state.player.credits)
  const setNotification = useCardStore(state => state.actions.setNotification)

  const validateBet = event => {
    event.preventDefault()

    bet <= credits
      ? startGame(bet)
      : setNotification({ message: 'You don\'t have enough credits!' })

    setBet(0)
  }

  return (
    <div>
      <p>Your bet: {bet}</p>
      <button style={{ marginRight: 5 }} onClick={() => setBet(0)}>Reset</button>

      <BetButton value={1} state={{ bet, setBet }}/>
      <BetButton value={10} state={{ bet, setBet }}/>
      <BetButton value={100} state={{ bet, setBet }}/>
      <BetButton value={500} state={{ bet, setBet }}/>

      <button style={{ marginLeft: 5 }} onClick={validateBet} disabled={!bet || bet > credits}>BET!</button>
    </div>
  )
}

export default PlaceBet