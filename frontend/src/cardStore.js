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
  notification: null,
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
          gameIsOn: false,
          notification: helper.winnerNotification(winner)
        }))
        setTimeout(() => helper.storeReset(set, get), 5000)

      } else {
        set(() => ({
          gameIsOn: true,
          player,
          dealer,
          doubleDownAllowed: bet * 2 > player.credits ? false : true
        }))
      }
    },

    stay: async () => {
      const { player, dealer, winner } = await cardService.stay()

      set(() => ({
        player,
        dealer,
        winner,
        gameIsOn: false,
        notification: helper.winnerNotification(winner)
      }))

      setTimeout(() => helper.storeReset(set, get), 5000)
    },

    hit: async () => {
      const { player, winner } = await cardService.hit()

      // if player busts, the dealer wins
      if (winner) {
        set(() => ({
          player,
          winner,
          gameIsOn: false,
          notification: helper.winnerNotification(winner)
        }))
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
        gameIsOn: false,
        notification: helper.winnerNotification(winner)
      }))

      setTimeout(() => helper.storeReset(set, get), 5000)
    },

    // (notificaiton) must be { message, color }
    setNotification: (notification) => {
      set(() => ({ notification }))
      setTimeout(() => { set(() => ({ notification: null })) }, 3000)
    }
  }
}))

export default useCardStore