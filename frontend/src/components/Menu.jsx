import useCardStore from '../cardStore'
import Notification from './Notification'

const Menu = () => {
  const credits = useCardStore(state => state.player.credits)
  const currentBet = useCardStore(state => state.player.bet)

  return (
    <div>
      <div>Credits: {credits - currentBet}</div>
      {currentBet && <div>Current bet: {currentBet}</div>}
      <Notification />
    </div>
  )
}

export default Menu