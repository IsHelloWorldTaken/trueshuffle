import { create } from 'zustand'
import cardService from './services/cardService'
import helper from './utils/helper'

const useCardStore = create((set, get) => ({
  player: {
    cards: helper.blankCards,
    points: null,
    credits: 0,
    bet: null
  },
  dealer: {
    cards: helper.blankCards,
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
        helper.finishGame(set, get, player, winner, dealer)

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

      helper.finishGame(set, get, player, winner, dealer)
    },

    hit: async () => {
      const { player, winner } = await cardService.hit()

      // if player busts, the dealer wins
      if (winner) {
        helper.finishGame(set, get, player, winner)

      } else {
        set(() => ({ player, doubleDownAllowed: false }))
      }
    },

    doubleDown: async () => {
      const { player, dealer, winner } = await cardService.doubleDown()

      helper.finishGame(set, get, player, winner, dealer)
    },

    // (notificaiton) accepts { message, style }
    setNotification: (notification) => {
      set(() => ({ notification }))
      setTimeout(() => { set(() => ({ notification: null })) }, 3000)
    }
  }
}))

export default useCardStore
export const useStoreActions = () => useCardStore(state => state.actions)