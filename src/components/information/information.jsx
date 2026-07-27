import { getWinner } from "../../utils/get-winner";
import styles from "./information.module.css";

export const GameInformation = ({ state }) => {
    const { field, currentPlayer } = state;

    const winPattern = getWinner(field);
    const winner = winPattern ? field[winPattern[0]] : '';
    const isDraw = !winner && field.every(cell => cell !== '');

    return (
        <section className={styles["information"]}>
            <h1 className={styles["information__title"]}>Крестики нолики</h1>
            
            {!isDraw && !winner && <div className={styles["information__player"]}>Ходит {currentPlayer}</div>}
            {isDraw && <div className={styles["information__player"]}>Игра окончена. Ничья</div>}
            {winner && <div className={styles["information__player"]}>Игра окончена. Победил {winner}</div>}
        </section>
    );
};
