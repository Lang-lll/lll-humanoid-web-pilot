import { Grid, Card, Slider } from 'antd-mobile'
import { jointConfig } from './config'
import styles from './index.module.less'

export default function JointPolit() {
  return (
    <div>
      <Grid columns={2}>
        {jointConfig.map((item) => (
          <Card key={item.id} title={item.name}>
            <Slider min={item.minAngle} max={item.maxAngle} />
            <div className={styles.jointPilotSliderTips}>
              <span>{item.minAngle}</span>
              <span>{item.maxAngle}</span>
            </div>
          </Card>
        ))}
      </Grid>
    </div>
  )
}
