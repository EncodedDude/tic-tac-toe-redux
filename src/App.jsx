import { appStore } from './store';
import { useState, useEffect } from 'react';
import { GameInformation, GameField, ButtonReset } from './components/index';
import styles from "./app.module.css";

function App() {
    const [storeState, setStoreState] = useState(appStore.getState());
    const { field } = storeState;

    const updateReactState = () => {
        setStoreState(appStore.getState());
    }

    useEffect(() => {
        const unsubscribe = appStore.subscribe(updateReactState);

        return () => {
            unsubscribe();
        }
    }, []);

    return (
        <div className={styles['game-container']}>
            <GameInformation state={storeState} />
            <GameField field={field} />
            <ButtonReset />
        </div>
    );
}

export default App;
