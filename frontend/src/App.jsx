import DealerCards from './components/DealerCards'
import PlayerCards from './components/PlayerCards'
import Menu from './components/Menu'
import { useEffect } from 'react'
import useCardStore from './cardStore'

const App = () => {

  const initialize = useCardStore(state => state.actions.initialize)

  useEffect(() => { initialize() }, [initialize])

  return (
    <div>
      <Menu />
      <DealerCards />
      <PlayerCards />
    </div>
  )
}

export default App