const PlayerControls = () => {

  const margin = { marginLeft: 5 }

  return (
    <div>
      <button style={margin}>HIT</button>
      <button style={margin}>STAY</button>
      <button style={margin}>DOUBLE DOWN</button>
    </div>
  )
}

export default PlayerControls