import { create } from 'zustand'

const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const useCardStore = create((set, get) => ({
  gameIsOn: false,
  dealerCards: [...blankCards],
  playerCards: [...blankCards],
  actions: {
    startGame: async () => {
      // start game
      await fetch('/api/start', { method: 'POST' })

      // give player and dealer 2 cards each
      let initialCards = {
        dealer: [],
        player: []
      }
      for (let i = 0; i < 4; i++) {
        const response = await fetch('/api/next')
        i < 2
          ? initialCards.player.push(await response.json())
          : initialCards.dealer.push(await response.json())
      }

      set(() => ({
        gameIsOn: true,
        playerCards: initialCards.player,
        dealerCards: initialCards.dealer
      }))
    }
  }
}))

export default useCardStore