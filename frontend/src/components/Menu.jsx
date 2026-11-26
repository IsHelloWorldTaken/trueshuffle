import useCardStore from '../store'

const Menu = () => {
  const credits = useCardStore(state => state.player.credits)
  const currentBet = useCardStore(state => state.player.bet)

  return (
    <div>
      <div>
        Credits: {credits}
      </div>
      <div>
        Current bet: {currentBet}
      </div>
    </div>
  )
}

export default Menu