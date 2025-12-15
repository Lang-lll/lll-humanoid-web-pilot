import { SafeArea, TextArea, Button } from 'antd-mobile'
import styles from './index.module.less'

export default function FooterInput() {
  return (
    <div className={styles.footerInputContainer}>
      <div className={styles.footerInputBody}>
        <TextArea />

        <Button color="primary">发送</Button>
      </div>

      <SafeArea position="bottom" />
    </div>
  )
}
