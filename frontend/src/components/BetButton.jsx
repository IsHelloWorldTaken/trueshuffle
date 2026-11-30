const BetButton = ({ value, state }) => {
  const { bet, setBet } = state

  return <button onClick={() => setBet(bet + value)}>{value}</button>
}

export default BetButton