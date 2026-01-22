import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { HUMANOID_STATUS } from '@/views/pilot/Pilot/constants'

export interface HumanoidState {
  status: HUMANOID_STATUS
}

const initialState: HumanoidState = {
  status: HUMANOID_STATUS.UNKNOW,
}

export const userSlice = createSlice({
  name: 'humanoid',
  initialState,
  reducers: {
    updateStatus: (state, action: PayloadAction<HUMANOID_STATUS>) => {
      state.status = action.payload
    },
  },
})

export const { updateStatus } = userSlice.actions
export default userSlice.reducer
