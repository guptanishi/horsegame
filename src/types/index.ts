export interface Horse {
  id: number
  name: string
  color: string
  colorName: string
  condition: number // 1-100
}

export interface RaceRound {
  roundNumber: number
  distance: number // 1200, 1400, 1600, 1800, 2000, 2200
  horses: Horse[] // 10 selected horses
  results: Horse[] // ordered by finish position
}

export type RaceStatus = 'idle' | 'running' | 'paused' | 'finished'
