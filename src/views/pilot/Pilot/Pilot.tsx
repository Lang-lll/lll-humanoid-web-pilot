import { SafeArea, CapsuleTabs } from 'antd-mobile'
import JointPolit from './components/JointPilot'
import styles from './index.module.less'

export default function Pilot() {
  return (
    <div>
      <CapsuleTabs className={styles.pilotTabsContainer}>
        <CapsuleTabs.Tab key="joint" title="关节" destroyOnClose>
          <JointPolit />
        </CapsuleTabs.Tab>
        <CapsuleTabs.Tab
          key="messages"
          title="消息"
          destroyOnClose
        ></CapsuleTabs.Tab>
      </CapsuleTabs>

      <SafeArea position="top" />
      <div style={{ height: '61px' }} />
      <SafeArea position="bottom" />
    </div>
  )
}
