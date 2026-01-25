import { HUMANOID_STATUS } from './constants'

export interface MessageDataItem {
  id: string
  source: 'pilot' | 'humanoid'
  data: MessageActionDataItem | MessageThinkingDataItem
}

export interface MessageActionTTSDataItem {
  type: 'tts'
  data: string
  emotion: string
  speed: number
}

export interface MessageActionTextDataItem {
  type: 'text'
  data: string
}

export interface MessageActionMotionDataItem {
  type: 'motion'
  action_id: string
  intensity: number
  speed: number
  action_data: {
    duration: number
    frames: Array<{
      time: number
      joints: Record<string, any>
    }>
  }
}

export interface MessageActionWaitDataItem {
  type: 'wait'
  duration: number
  reason: string
}

export interface MessageActionDataItem {
  type: 'action'
  data:
    | MessageActionTTSDataItem
    | MessageActionMotionDataItem
    | MessageActionWaitDataItem
    | MessageActionTextDataItem
}

export interface MessageThinkingDataItem {
  type: 'thinking'
  data: {
    type: string
    text: string
  }
}

export interface MessagePublishStatusDataItem {
  type: 'publish_status'
  data: { status: HUMANOID_STATUS }
}

export interface MessageClientItem<T = any> {
  id: string
  type: string
  data: T
  timestamp: string
  source: 'pilot' | 'humanoid'
}

export interface WebsocketMessageMap {
  action: MessageClientItem<MessageActionDataItem>
  thinking: MessageClientItem<MessageThinkingDataItem>
  publish_status: MessageClientItem<MessagePublishStatusDataItem>
  open: { type: 'open' }
}

export type AddPilotTextMessage = (data: MessageTextDataItem) => void
