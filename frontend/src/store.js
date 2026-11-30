import { create } from 'zustand'
import cardService from './services/cardService'
import helper from './utils/helper'

const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const useCardStore = create((set, get) => ({
  player: {
    cards: blankCards,
    points: null,
    credits: 0,
    bet: null
  },
  dealer: {
    cards: blankCards,
    points: null,
  },
  gameIsOn: false,
  doubleDownAllowed: true,
  winner: null,
  actions: {
    initialize: async () => {
      const { credits } = await cardService.initialize()

      set(() => ({ player: { ...get().player, credits } }))
    },
    startGame: async (bet) => {
      const { player, dealer, winner } = await cardService.startGame(bet)

      // if player gets blackjack
      if (winner) {
        set(() => ({
          player,
          dealer,
          winner,
        }))

        setTimeout(() => helper.storeReset(set, get), 5000)

      } else {
        set(() => ({
          gameIsOn: true,
          player,
          dealer,
        }))
      }
    },
    stay: async () => {
      const { player, dealer, winner } = await cardService.stay()

      console.log('winner: ', winner)
      console.log('credits: ', player.credits)

      set(() => ({
        player,
        dealer,
        winner,
        gameIsOn: false
      }))

      setTimeout(() => helper.storeReset(set, get), 5000)
    },
    hit: async () => {
      const { player, winner } = await cardService.hit()

      // if player busts, the dealer wins
      if (winner) {
        set(() => ({ player, winner, gameIsOn: false }))
        setTimeout(() => helper.storeReset(set, get), 5000)

      } else {
        set(() => ({ player, doubleDownAllowed: false }))
      }
    },
    doubleDown: async () => {
      const { player, dealer, winner } = await cardService.doubleDown()

      set(() => ({
        player,
        dealer,
        winner,
        gameIsOn: false
      }))

      setTimeout(() => helper.storeReset(set, get), 5000)
    }
  }
}))

export default useCardStore