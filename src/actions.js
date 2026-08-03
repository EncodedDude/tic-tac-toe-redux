import { ACTION_TYPE } from './constants/ACTION_TYPE';

export const gameReset = () => ({
    type: ACTION_TYPE.GAME_RESET
})

export const gameMove = (cellIndex) => ({
    type: ACTION_TYPE.GAME_MOVE,
    payload: cellIndex,
})