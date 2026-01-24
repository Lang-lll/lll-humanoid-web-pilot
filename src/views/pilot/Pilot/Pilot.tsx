import { useMessages } from './hooks/useMessages'
import { SafeArea, CapsuleTabs } from 'antd-mobile'
import Header from './components/Header'
import JointPolit from './components/JointPilot'
import Telepathy from './components/Telepathy'
import Command from './components/Command'
import styles from './index.module.less'

export default function Pilot() {
  const { messages, addPilotTextMessage, messageWakeUp, messageSleep } =
    useMessages()

  return (
    <div>
      <Header />
      <CapsuleTabs className={styles.pilotTabsContainer}>
        <CapsuleTabs.Tab key="joint" title="关节" destroyOnClose>
          <JointPolit />
        </CapsuleTabs.Tab>

        <CapsuleTabs.Tab key="telepathy" title="消息" destroyOnClose>
          <Telepathy
            messages={messages}
            addPilotTextMessage={addPilotTextMessage}
          />
        </CapsuleTabs.Tab>

        <CapsuleTabs.Tab key="command" title="指令">
          <Command onWakeUp={messageWakeUp} onSleep={messageSleep} />
        </CapsuleTabs.Tab>
      </CapsuleTabs>

      <SafeArea position="bottom" />
    </div>
  )
}
