import { useState, useEffect, useRef } from 'react'
import { useAppDispatch } from '@@/exports'
import { WSCore } from 'lll-websocket'
import { updateStatus } from '@/store/slice/humanoid'
import type {
  MessageDataItem,
  MessageActionTextDataItem,
  MessageClientItem,
  MessageActionDataItem,
  MessageThinkingDataItem,
  WebsocketMessageMap,
  AddPilotTextMessage,
} from '../types'

export function useMessages(): {
  messages: MessageDataItem[]
  messageWakeUp: () => void
  messageSleep: () => void
  addMessage: (
    data:
      | MessageClientItem<MessageActionDataItem>
      | MessageClientItem<MessageThinkingDataItem>,
  ) => void
  addPilotTextMessage: AddPilotTextMessage
} {
  const [messages, setMessages] = useState<MessageDataItem[]>([])
  const wsRef = useRef<WSCore<WebsocketMessageMap> | null>(null)
  const dispatch = useAppDispatch()

  useEffect(() => {
    const ws = new WSCore<WebsocketMessageMap>({
      url: 'http://localhost:9100',
      heartbeatOptions: {
        enabled: true,
        interval: 30000,
        timeout: 800000,
        message: 'heartbeat',
        isHeartbeat: (msg) => msg === 'heartbeat',
      },
      // @ts-ignore
      logger: console,
    })

    ws.connect()

    ws.on('open', () => {
      setTimeout(() => {
        ws.send(
          JSON.stringify({
            type: 'publish_status',
          }),
        )
      })
    })

    ws.on('action', addMessage)

    ws.on('thinking', addMessage)

    ws.on('publish_status', (data) => {
      dispatch(updateStatus(data.data.data.status))
    })

    wsRef.current = ws

    return () => {
      ws.destroy()
      wsRef.current = null
    }
  }, [])

  function addMessage(
    data:
      | MessageClientItem<MessageActionDataItem>
      | MessageClientItem<MessageThinkingDataItem>,
  ) {
    setMessages((currentMessages) =>
      currentMessages.concat([
        { id: data.id, source: data.source, data: data.data },
      ]),
    )
  }

  function addPilotTextMessage(data: MessageActionTextDataItem) {
    if (!wsRef.current) {
      return
    }

    wsRef.current.send(JSON.stringify(data))
  }

  function messageWakeUp() {
    if (!wsRef.current) {
      return
    }

    wsRef.current.send(JSON.stringify({ type: 'wake_up' }))
  }

  function messageSleep() {
    if (!wsRef.current) {
      return
    }

    wsRef.current.send(JSON.stringify({ type: 'sleep' }))
  }

  return {
    messages,
    messageWakeUp,
    messageSleep,
    addMessage,
    addPilotTextMessage,
  }
}
