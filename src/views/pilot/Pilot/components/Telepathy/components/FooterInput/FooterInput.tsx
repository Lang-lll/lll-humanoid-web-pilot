import { useState } from 'react'
import { useAppSelector } from '@@/exports'
import { SafeArea, TextArea, Button } from 'antd-mobile'
import styles from './index.module.less'
import { HUMANOID_STATUS } from '@/views/pilot/Pilot/constants'

export interface FooterInputProps {
  onSend?: (val: string) => void
}

export default function FooterInput(props: FooterInputProps) {
  const { onSend } = props
  const [value, setValue] = useState('')
  const status = useAppSelector((state) => state.humanoid.status)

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

        <Button
          color="primary"
          disabled={status !== HUMANOID_STATUS.AWARE}
          onClick={sendText}
        >
          发送
        </Button>
      </div>

      <SafeArea position="bottom" />
    </div>
  )
}
