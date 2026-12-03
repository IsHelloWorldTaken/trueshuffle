const BetButton = ({ value, state }) => {
  const { bet, setBet } = state

  return (
    <button style={{ margin: 1 }} onClick={() => setBet(bet + value)}>
      {value}
    </button>
  )
}

export default BetButton