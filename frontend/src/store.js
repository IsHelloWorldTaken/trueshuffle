import { create } from 'zustand'
import cardService from './services/cardService'

const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const useCardStore = create((set) => ({
  gameIsOn: false,
  dealerCards: blankCards,
  playerCards: blankCards,
  actions: {
    startGame: async () => {
      const { playerCards, dealerCards } = await cardService.initialize()

      set(() => ({
        gameIsOn: true,
        playerCards,
        dealerCards,
      }))
    }
  }
}))

export default useCardStore