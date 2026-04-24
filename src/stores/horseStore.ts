import { defineStore } from 'pinia'
import type { Horse } from '@/types'

const HORSE_NAMES = [
  'Ada Lovelace',
  'Grace Hopper',
  'Margaret Hamilton',
  'Joan Clarke',
  'Radia Perlman',
  'Barbara Liskov',
  'Fran Allen',
  'Jean Sammet',
  'Adele Goldberg',
  'Mary Allen Wilkes',
  'Betty Holberton',
  'Carol Shaw',
  'Roberta Williams',
  'Dona Bailey',
  'Brenda Laurel',
  'Kim Swift',
  'Jade Raymond',
  'Amy Hennig',
  'Corrinne Yu',
  'Megan Gaiser',
]

const COLORS = [
  '#e63946',
  '#457b9d',
  '#f4d03f',
  '#2ecc71',
  '#9b59b6',
  '#e67e22',
  '#1abc9c',
  '#e91e63',
  '#00bcd4',
  '#ff5722',
  '#607d8b',
  '#795548',
  '#8bc34a',
  '#ff9800',
  '#3f51b5',
  '#009688',
  '#f06292',
  '#aed581',
  '#4dd0e1',
  '#ce93d8',
]

export const useHorseStore = defineStore('horses', {
  state: () => ({
    horses: [] as Horse[],
  }),
  actions: {
    generateHorses() {
      this.horses = HORSE_NAMES.map((name, index) => ({
        id: index + 1,
        name,
        color: COLORS[index],
        condition: Math.floor(Math.random() * 100) + 1,
      }))
    },
    selectRandomHorses(count = 10): Horse[] {
      const shuffled = [...this.horses].sort(() => Math.random() - 0.5)
      return shuffled.slice(0, count)
    },
  },
})
