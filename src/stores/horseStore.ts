import { defineStore } from 'pinia'
import { ref } from 'vue'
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

const HORSE_COLORS = [
  { hex: '#e63946', name: 'Red' },
  { hex: '#457b9d', name: 'Blue' },
  { hex: '#f4d03f', name: 'Yellow' },
  { hex: '#2ecc71', name: 'Green' },
  { hex: '#9b59b6', name: 'Purple' },
  { hex: '#e67e22', name: 'Orange' },
  { hex: '#1abc9c', name: 'Teal' },
  { hex: '#e91e63', name: 'Pink' },
  { hex: '#00bcd4', name: 'Cyan' },
  { hex: '#ff5722', name: 'Deep Orange' },
  { hex: '#607d8b', name: 'Blue Grey' },
  { hex: '#795548', name: 'Brown' },
  { hex: '#8bc34a', name: 'Light Green' },
  { hex: '#ff9800', name: 'Amber' },
  { hex: '#3f51b5', name: 'Indigo' },
  { hex: '#009688', name: 'Dark Teal' },
  { hex: '#f06292', name: 'Light Pink' },
  { hex: '#aed581', name: 'Lime' },
  { hex: '#4dd0e1', name: 'Light Blue' },
  { hex: '#ce93d8', name: 'Lavender' },
]

export const useHorseStore = defineStore('horses', () => {
  const horses = ref<Horse[]>([])

  function generateHorses() {
    horses.value = HORSE_NAMES.map((name, index) => ({
      id: index + 1,
      name,
      color: HORSE_COLORS[index % HORSE_COLORS.length]?.hex ?? '#4a7c59',
      colorName: HORSE_COLORS[index % HORSE_COLORS.length]?.name ?? 'Unknown',
      condition: Math.floor(Math.random() * 100) + 1,
    }))
  }

  function selectRandomHorses(count = 10): Horse[] {
    const shuffled = [...horses.value].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, count)
  }

  return { horses, generateHorses, selectRandomHorses }
})
