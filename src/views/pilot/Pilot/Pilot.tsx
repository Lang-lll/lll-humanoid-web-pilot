import { SafeArea, CapsuleTabs } from 'antd-mobile'
import JointPolit from './components/JointPilot'
import Telepathy from './components/Telepathy'
import styles from './index.module.less'

export default function Pilot() {
  return (
    <div>
      <CapsuleTabs className={styles.pilotTabsContainer}>
        <CapsuleTabs.Tab key="joint" title="关节" destroyOnClose>
          <JointPolit />
        </CapsuleTabs.Tab>

        <CapsuleTabs.Tab key="telepathy" title="消息" destroyOnClose>
          <Telepathy />
        </CapsuleTabs.Tab>
      </CapsuleTabs>

      <SafeArea position="bottom" />
    </div>
  )
}
