import { gameMove } from "../../actions";
import styles from "./field-cell.module.css";

export const FieldCell = ({ cell, index, hasWinner }) => {

    const clickCell = () => {
        if (!hasWinner) {
            gameMove(index);
        }
    }

    return (
        <div className={styles["field-cell"]} onClick={clickCell} disabled={hasWinner}>
            {cell}
        </div>
    );
};
