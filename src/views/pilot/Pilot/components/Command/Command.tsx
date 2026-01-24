import { useAppSelector } from '@@/exports'
import { Button, Grid } from 'antd-mobile'
import { HUMANOID_STATUS } from '../../constants'

export default function Command(props: {
  onWakeUp?: () => void
  onSleep?: () => void
}) {
  const { onWakeUp, onSleep } = props
  const status = useAppSelector((state) => state.humanoid.status)

  return (
    <Grid columns={2} gap={16}>
      <Grid.Item>
        <Button
          block
          size="large"
          color="primary"
          disabled={status !== HUMANOID_STATUS.AWAITING}
          onClick={onWakeUp}
        >
          唤醒
        </Button>
      </Grid.Item>

      <Grid.Item>
        <Button
          block
          size="large"
          color="primary"
          disabled={
            status !== HUMANOID_STATUS.AWARE &&
            status !== HUMANOID_STATUS.PERCEIVING
          }
          onClick={onSleep}
        >
          沉睡
        </Button>
      </Grid.Item>
    </Grid>
  )
}
