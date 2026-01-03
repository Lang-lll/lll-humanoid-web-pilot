import { useState, useEffect, useRef } from 'react'
import { WSCore } from 'lll-websocket'
import type {
  MessageDataItem,
  MessageTextDataItem,
  MessageClientItem,
  WebsocketMessageMap,
  AddPilotTextMessage,
} from '../types'

export function useMessages(): {
  messages: MessageDataItem[]
  addMessage: (data: MessageClientItem) => void
  addPilotTextMessage: AddPilotTextMessage
} {
  const [messages, setMessages] = useState<MessageDataItem[]>([])
  const wsRef = useRef<WSCore<WebsocketMessageMap> | null>(null)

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

    ws.on('tts', addMessage)

    ws.on('motion', addMessage)

    ws.on('wait', addMessage)

    ws.on('text', addMessage)

    wsRef.current = ws

    return () => {
      ws.destroy()
      wsRef.current = null
    }
  }, [])

  function addMessage(data: MessageClientItem) {
    setMessages((currentMessages) =>
      currentMessages.concat([
        { id: data.id, source: data.source, data: data.data },
      ])
    )
  }

  function addPilotTextMessage(data: MessageTextDataItem) {
    if (!wsRef.current) {
      return
    }

    wsRef.current.send(JSON.stringify(data))
  }

  return {
    messages,
    addMessage,
    addPilotTextMessage,
  }
}
