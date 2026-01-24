import { HUMANOID_STATUS } from './constants'

export interface MessageDataItem {
  id: string
  source: 'pilot' | 'humanoid'
  data:
    | MessageTTSDataItem
    | MessageMotionDataItem
    | MessageWaitDataItem
    | MessageTextDataItem
    | MessageMorningDataItem
}

export interface MessageTTSDataItem {
  type: 'tts'
  data: string
  emotion: string
  speed: number
}

export interface MessageTextDataItem {
  type: 'text'
  data: string
}

export interface MessageMotionDataItem {
  type: 'motion'
  action_id: string
  intensity: number
  speed: number
  action_data: any
}

export interface MessageWaitDataItem {
  type: 'wait'
  duration: number
  reason: string
}

export interface MessageMorningDataItem {
  type: 'morning'
  data: string
}

export interface MessagePublishStatusDataItem {
  type: 'publish_status'
  status: HUMANOID_STATUS
}

export interface MessageClientItem {
  id: string
  type: string
  data:
    | MessageTTSDataItem
    | MessageMotionDataItem
    | MessageWaitDataItem
    | MessageMorningDataItem
  timestamp: string
  source: 'pilot' | 'humanoid'
}

export interface WebsocketMessageMap {
  tts: MessageClientItem
  motion: MessageClientItem
  wait: MessageClientItem
  text: MessageClientItem
  morning: MessageClientItem
  publish_status: { data: MessagePublishStatusDataItem }
  open: { type: 'open' }
}

export type AddPilotTextMessage = (data: MessageTextDataItem) => void
