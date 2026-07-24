import { appStore } from './store';

export const gameReset = () => {
    appStore.dispatch({ type: 'game/reset' });
}

export const gameMove = (cellIndex) => {
    appStore.dispatch({ type: 'game/move', payload: cellIndex });
}