import { gameMove } from "../../actions";
import { appStore } from "../../store";
import { FieldCell } from "../field-cell/field-cell";
import styles from "./field.module.css";

export const GameField = () => {
    const { field, isDraw, isWin } = appStore.getState();
    const isGameEnded = isWin || isDraw;

    const clickCell = (indexCell) => {
        if (field[indexCell] !== '' || isGameEnded) return;
        appStore.dispatch(gameMove(indexCell));
    }

    return (
        <section className={styles.field}>
            {field.map((cell, index) => (
                <FieldCell
                    key={index}
                    cell={cell}
                    isGameEnded={isGameEnded}
                    clickCell={() => clickCell(index)}
                />
            ))}
        </section>
    );
};
