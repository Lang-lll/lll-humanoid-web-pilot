import { JOINT_IDS } from './constants'
import type { JointItem } from './types'

export const jointConfig: JointItem[] = [
  {
    id: JOINT_IDS.SHOULDER_LEFT_PITCH,
    name: '左肩上下',
    minAngle: -10,
    maxAngle: 60,
  },
  {
    id: JOINT_IDS.SHOULDER_RIGHT_PITCH,
    name: '右肩上下',
    minAngle: -10,
    maxAngle: 60,
  },
  {
    id: JOINT_IDS.ELBOW_LEFT,
    name: '左肘关节',
    minAngle: 0,
    maxAngle: 70,
  },
  {
    id: JOINT_IDS.ELBOW_RIGHT,
    name: '右肘关节',
    minAngle: 0,
    maxAngle: 70,
  },
  {
    id: JOINT_IDS.HIP_LEFT,
    name: '左髋关节',
    minAngle: -10,
    maxAngle: 150,
  },
  {
    id: JOINT_IDS.HIP_RIGHT,
    name: '右髋关节',
    minAngle: -10,
    maxAngle: 150,
  },
  {
    id: JOINT_IDS.KNEE_LEFT,
    name: '左膝关节',
    minAngle: 0,
    maxAngle: 150,
  },
  {
    id: JOINT_IDS.KNEE_RIGHT,
    name: '右膝关节',
    minAngle: 0,
    maxAngle: 150,
  },
]
