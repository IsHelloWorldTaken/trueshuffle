import usePlayerStore from '../playerStore'

const PlayerControls = () => {

  const hit = usePlayerStore(state => state.actions.hit)

  const handleHit = event => {
    event.preventDefault()
    hit()
  }

  const margin = { marginLeft: 5 }

  return (
    <div>
      <button onClick={handleHit} style={margin}>HIT</button>
      <button style={margin}>STAY</button>
      <button style={margin}>DOUBLE DOWN</button>
    </div>
  )
}

export default PlayerControls