import { SafeArea } from 'antd-mobile'
import MessagesBox from './components/MessagesBox'
import FooterInput from './components/FooterInput'
import type {
  MessageDataItem,
  AddPilotTextMessage,
} from '@/views/pilot/Pilot/types'

export interface TelepathyProps {
  messages?: MessageDataItem[]
  addPilotTextMessage?: AddPilotTextMessage
}

export default function Telepathy(props: TelepathyProps) {
  const { messages, addPilotTextMessage } = props

  function sendTextMessage(text: string) {
    addPilotTextMessage?.({
      type: 'text',
      data: text,
    })
  }

  return (
    <div>
      <MessagesBox messages={messages} />

      <div style={{ height: '103px' }} />
      <SafeArea position="bottom" />
      <FooterInput onSend={sendTextMessage} />
    </div>
  )
}
