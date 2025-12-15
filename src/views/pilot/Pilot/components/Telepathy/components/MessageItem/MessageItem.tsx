import classNames from 'classnames'
import styles from './index.module.less'

export default function MessageItem(props: {
  direction?: 'left' | 'right'
  children?: React.ReactNode
}) {
  const { children, direction } = props

  return (
    <div
      className={classNames(styles.messageItem, {
        [styles.messageItemLeft]: direction === 'left',
      })}
    >
      <div>{children}</div>
    </div>
  )
}
