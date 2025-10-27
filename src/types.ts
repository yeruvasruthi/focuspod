export type Mood = 'stressed' | 'sleepy' | 'focused' | 'sad' | 'energized'

export interface SessionLog {
  id: string
  mood: Mood
  task: string
  startTime: string
  endTime: string | null
  playlistHint: string
}
