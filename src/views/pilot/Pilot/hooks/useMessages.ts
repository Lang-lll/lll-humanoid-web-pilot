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
  addHumanoidMessage: (data: MessageClientItem) => void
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

    ws.on('tts', addHumanoidMessage)

    ws.on('motion', addHumanoidMessage)

    ws.on('wait', addHumanoidMessage)

    wsRef.current = ws

    return () => {
      ws.destroy()
      wsRef.current = null
    }
  }, [])

  function addHumanoidMessage(data: MessageClientItem) {
    setMessages((currentMessages) =>
      currentMessages.concat([
        { id: data.id, source: 'humanoid', data: data.data },
      ])
    )
  }

  function addPilotTextMessage(data: MessageTextDataItem) {
    if (!wsRef.current) {
      return
    }

    // TODO: 真正的成功
    const success = wsRef.current.send(JSON.stringify(data))

    if (success) {
      setMessages((currentMessages) =>
        currentMessages.concat([
          {
            id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            source: 'pilot',
            data: data,
          },
        ])
      )
    }
  }

  return {
    messages,
    addHumanoidMessage,
    addPilotTextMessage,
  }
}
