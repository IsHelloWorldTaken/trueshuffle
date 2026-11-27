const baseUrl = 'http://localhost:5173/api'

const initialize = async () => {
  const response = await fetch(`${baseUrl}/initialize`, { method: 'POST' })

  return response.json()
}

const startGame = async (bet) => {
  const response = await fetch(`${baseUrl}/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bet })
  })

  return response.json()
}

const stay = async () => {
  const response = await fetch(`${baseUrl}/stay`, { method: 'POST' })

  return response.json()
}

const hit = async () => {
  const response = await fetch(`${baseUrl}/hit`, { method: 'POST' })

  return response.json()
}

const doubleDown = async () => {
  const response = await fetch(`${baseUrl}/doubledown`, { method: 'POST' })

  return response.json()
}

export default { initialize, startGame, stay, hit, doubleDown }