import { useState } from 'react'
import { SafeArea, TextArea, Button } from 'antd-mobile'
import styles from './index.module.less'

export interface FooterInputProps {
  onSend?: (val: string) => void
}

export default function FooterInput(props: FooterInputProps) {
  const { onSend } = props
  const [value, setValue] = useState('')

  function sendText() {
    onSend?.(value)
    setValue('')
  }

  return (
    <div className={styles.footerInputContainer}>
      <div className={styles.footerInputBody}>
        <TextArea
          value={value}
          onChange={(val) => {
            setValue(val)
          }}
        />

        <Button color="primary" onClick={sendText}>
          发送
        </Button>
      </div>

      <SafeArea position="bottom" />
    </div>
  )
}
