import { create } from 'zustand'

const usePlayerStore = create((set) => ({
  cards: ['card', 'card'],
  actions: {
    hit: () => set(state => ({ cards: state.cards.concat('card') }))
  }
}))

export default usePlayerStore