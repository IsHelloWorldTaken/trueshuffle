import { create } from 'zustand'
import cardService from './services/cardService'

const blankCards = [
  { value: '0', suit: 'blank' },
  { value: '0', suit: 'blank' }
]

const useCardStore = create((set, get) => ({
  player: {
    cards: blankCards,
    points: 0,
    credits: 0,
    bet: 0
  },
  dealer: {
    cards: blankCards,
    points: 0,
  },
  gameIsOn: false,
  doubleDownAllowed: true,
  hitAllowed: true,
  winner: null,
  actions: {
    initialize: async () => {
      const { player } = await cardService.initialize()

      set(() => ({ player: { ...get().player, credits: player.credits } }))
    },
    startGame: async (bet) => {
      const { player, dealer } = await cardService.startGame(bet)

      set(() => ({
        gameIsOn: true,
        doubleDownAllowed: true,
        player,
        dealer,
      }))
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

      setTimeout(() => set(() => ({
        player: { ...get().player, cards: blankCards, points: 0 },
        dealer: { ...get().dealer, cards: blankCards, points: 0 }
      })), 5000)
    },
    hit: async () => {
      const { player, winner } = await cardService.hit()

      if (winner) {
        set(() => ({ player, winner, gameIsOn: false }))

        setTimeout(() => set(() => ({
          player: { ...get().player, cards: blankCards, points: 0 },
          dealer: { ...get().dealer, cards: blankCards, points: 0 }
        })), 5000)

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

      setTimeout(() => {
        set(() => ({
          player: {
            ...get().player,
            cards: blankCards,
            points: 0,
            bet: 0
          },
          dealer: {
            cards: blankCards,
            points: 0
          }
        }))
      }, 5000)
    }
  }
}))

export default useCardStore