import { Tag } from 'antd-mobile'
import MessageExpand from './MessageExpand'
import MessageItem from '../MessageItem'
import type {
  MessageDataItem,
  MessageActionMotionDataItem,
} from '@/views/pilot/Pilot/types'

export interface MessagesBoxProps {
  messages?: MessageDataItem[]
}

export default function MessagesBox(props: MessagesBoxProps) {
  const { messages } = props

  function renderMessage(data: MessageDataItem['data']) {
    if (data.type === 'action') {
      switch (data.data.type) {
        case 'text':
          return data.data.data
        case 'tts':
          return data.data.data
        case 'motion':
          return (
            <>
              <span key="title" style={{ marginRight: '2px' }}>
                动作:
              </span>
              <Tag key="tag" color="primary" fill="outline">
                {data.data.action_id}
              </Tag>
              <MessageExpand>
                <p key="time">总时间: {data.data.action_data.duration}</p>
                {data.data.action_data.frames.map((item) => (
                  <div
                    key={`time-${(data.data as MessageActionMotionDataItem).action_id}`}
                  >
                    <p>时间: {item.time}</p>
                    {Object.entries(item.joints).map(([key, joint]) => (
                      <p key={`joint-${key}`}>
                        {key}: {joint}
                      </p>
                    ))}
                  </div>
                ))}
              </MessageExpand>
            </>
          )
        case 'wait':
          return (
            <>
              <span style={{ marginRight: '2px' }}>等待:</span>
              <Tag fill="outline">{data.data.duration}</Tag>
            </>
          )
        default:
          return null
      }
    } else if (data.type === 'thinking') {
      return `想法: ${data.data.text}`
    }
    return null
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
