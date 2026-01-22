export enum HUMANOID_STATUS {
  STIRRING = 'stirring',
  AWAITING = 'awaiting',
  AWARE = 'aware',
  PERCEIVING = 'perceiving',
  WINDING_DOWN = 'winding_down',
  SLEEP = 'sleep',
  DREAMING = 'dreaming',
  UNKNOW = 'unknow',
}

export const HUMANOID_STATUS_MAP = {
  [HUMANOID_STATUS.STIRRING]: '',
  [HUMANOID_STATUS.AWAITING]: '',
  [HUMANOID_STATUS.AWARE]: '',
  [HUMANOID_STATUS.PERCEIVING]: '',
  [HUMANOID_STATUS.WINDING_DOWN]: '',
  [HUMANOID_STATUS.SLEEP]: '',
  [HUMANOID_STATUS.DREAMING]: '',
  [HUMANOID_STATUS.UNKNOW]: '未知',
}
