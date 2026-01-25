import { useState } from 'react'
import styles from './messageExpand.module.less'

export default function MessageExpand(props: { children: React.ReactNode }) {
  const { children } = props
  const [isExpand, setIsExpand] = useState(false)

  return (
    <div className={styles.messageExpandContainer}>
      <div onClick={() => void setIsExpand(!isExpand)}>
        {isExpand ? '隐藏' : '展开'}
      </div>

      {isExpand && (
        <div className={styles.messageExpandContent}>{children}</div>
      )}
    </div>
  )
}
