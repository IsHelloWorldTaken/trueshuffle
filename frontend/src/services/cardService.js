const baseUrl = 'http://localhost:5173/api'

const getCards = async (amount, isDealer) => {
  const response = await fetch(`${baseUrl}/next`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount, dealer: isDealer })
  })

  return response.json()
}

const initialize = async () => {
  await fetch(`${baseUrl}/start`, { method: 'POST' })

  const playerCards = await getCards(2)
  const dealerCards = await getCards(2, true)

  return ({ playerCards, dealerCards })
}

export default { initialize }