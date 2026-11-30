import { useState } from 'react'
import BetButton from './BetButton'
import useCardStore from '../store'

const PlaceBet = () => {
  const [ bet, setBet ] = useState(0)
  const startGame = useCardStore(state => state.actions.startGame)

  const confirmBet = event => {
    event.preventDefault()

    console.log('Betting: ', bet)
    startGame(bet)
    setBet(0)
  }

  return (
    <div>
      <p>Your bet: {bet}</p>
      <button onClick={() => setBet(0)}>Reset</button>
      <BetButton value={1} state={{ bet, setBet }}/>
      <BetButton value={10} state={{ bet, setBet }}/>
      <BetButton value={100} state={{ bet, setBet }}/>
      <BetButton value={500} state={{ bet, setBet }}/>
      <button onClick={confirmBet}>BET</button>
    </div>
  )
}

export default PlaceBet