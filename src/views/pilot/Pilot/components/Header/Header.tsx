import { useAppSelector } from '@@/exports'
import { NavBar } from 'antd-mobile'
import { HUMANOID_STATUS_MAP } from '../../constants'
import styles from './header.module.less'

export default function Header() {
  const status = useAppSelector((state) => state.humanoid.status)

  return (
    <NavBar className={styles.headerContainer} backIcon={false}>
      状态: {HUMANOID_STATUS_MAP[status]}
    </NavBar>
  )
}
