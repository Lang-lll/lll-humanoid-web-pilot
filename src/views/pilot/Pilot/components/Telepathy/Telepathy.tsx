import { SafeArea } from 'antd-mobile'
import MessagesBox from './components/MessagesBox'
import FooterInput from './components/FooterInput'

export default function Messages() {
  return (
    <div>
      <MessagesBox />

      <div style={{ height: '103px' }} />
      <SafeArea position="bottom" />
      <FooterInput />
    </div>
  )
}
