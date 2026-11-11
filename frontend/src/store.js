import { create } from 'zustand'

const useCardStore = create((set, get) => ({
  dealerCards: [],
  playerCards: [{ value: 'A', suit: 'spades' }, { value: 'K', suit: 'hearts' }],
  // actions: {
  //   start: () => set(() => ({}))
  // }
}))

export default useCardStore