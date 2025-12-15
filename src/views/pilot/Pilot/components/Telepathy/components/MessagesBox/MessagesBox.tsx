import { Tag } from 'antd-mobile'
import MessageItem from '../MessageItem'
import type { MessagesDataItem } from '../../types'

export default function MessagesBox() {
  return (
    <div>
      <MessageItem>test</MessageItem>
      <MessageItem direction="left">test</MessageItem>
      <MessageItem direction="left">
        <span style={{ marginRight: '2px' }}>等待:</span>
        <Tag fill="outline">1s</Tag>
      </MessageItem>
      <MessageItem direction="left">
        <span style={{ marginRight: '2px' }}>动作:</span>
        <Tag color="primary" fill="outline">
          test
        </Tag>
      </MessageItem>
    </div>
  )
}
