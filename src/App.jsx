import { appStore } from "./store";
import { useState, useEffect } from "react";
import { GameInformation, GameField, ButtonReset } from "./components/index";
import styles from "./app.module.css";

function App() {
    const [storeState, setStoreState] = useState(appStore.getState());

    useEffect(() => {
        const unsubscribe = appStore.subscribe(() =>
            setStoreState(appStore.getState()),
        );

        return () => unsubscribe();
    }, []);

    return (
        <div className={styles["game-container"]}>
            <GameInformation />
            <GameField />
            <ButtonReset />
        </div>
    );
}

export default App;
