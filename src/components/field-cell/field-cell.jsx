import { gameMove } from "../../actions";
import styles from "./field-cell.module.css";

export const FieldCell = ({ cell, index }) => {
    return (
        <div className={styles["field-cell"]} onClick={() => gameMove(index)}>
            {cell}
        </div>
    );
};
