export interface KPIData {
  users_count: number
  songs_count: number
  artists_count: number
  playlists_count: number
  plays_count: number
  active_users: number
  recent_registers: number
  today_play_count: number
}

export interface StreamingActivityData {
  date: string
  streams: number
}

export interface TopTrackData {
  id: number
  title: string
  artist: string
  streams: number
  cover_image?: string
}

export interface SubscriptionData {
  label: string
  value: number
  color: string
}