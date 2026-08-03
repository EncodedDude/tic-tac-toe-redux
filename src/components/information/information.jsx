import { appStore } from "../../store";
import styles from "./information.module.css";

export const GameInformation = () => {
    const { currentPlayer, isWin, isDraw } = appStore.getState();

    const information = () => {
        if (isWin) return `Игра окончена, победил ${currentPlayer}`;
        if (isDraw) return "Игра окончена. Ничья";
        return `Ходит ${currentPlayer}`;
    };

    return (
        <section className={styles["information"]}>
            <h1 className={styles["information__title"]}>Крестики нолики</h1>
            <div className={styles["information__player"]}>{information()}</div>
        </section>
    );
};
