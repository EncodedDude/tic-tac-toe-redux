import styles from "./field-cell.module.css";

export const FieldCell = ({ cell, clickCell, isGameEnded }) => {

    return (
        <div className={styles["field-cell"]} onClick={clickCell} disabled={isGameEnded}>
            {cell}
        </div>
    );
};
