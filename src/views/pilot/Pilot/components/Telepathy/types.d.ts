export interface MessagesDataItem {
  type: 'tts' | 'text' | 'motor' | 'wait'
  data?: string
  action_id?: string
  action_category?: string
  duration?: number
}
