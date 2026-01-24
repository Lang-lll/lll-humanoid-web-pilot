import { Tag } from 'antd-mobile'
import MessageItem from '../MessageItem'
import type { MessageDataItem } from '@/views/pilot/Pilot/types'

export interface MessagesBoxProps {
  messages?: MessageDataItem[]
}

export default function MessagesBox(props: MessagesBoxProps) {
  const { messages } = props

  function renderMessage(data: MessageDataItem['data']) {
    switch (data.type) {
      case 'text':
        return data.data
      case 'tts':
        return data.data
      case 'motion':
        return (
          <>
            <span style={{ marginRight: '2px' }}>动作:</span>
            <Tag color="primary" fill="outline">
              {data.action_id}
            </Tag>
          </>
        )
      case 'wait':
        return (
          <>
            <span style={{ marginRight: '2px' }}>等待:</span>
            <Tag fill="outline">{data.duration}</Tag>
          </>
        )
      case 'morning':
        return `想法: ${data.data}`
      default:
        return null
    }
  }

  return (
    <div>
      {messages?.map((item) => (
        <MessageItem
          key={item.id}
          direction={item.source === 'humanoid' ? 'left' : 'right'}
        >
          {renderMessage(item.data)}
        </MessageItem>
      ))}
    </div>
  )
}
