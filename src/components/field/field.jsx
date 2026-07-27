import { FieldCell } from "../field-cell/field-cell";
import { getWinner } from "../../utils/get-winner";
import styles from "./field.module.css";

export const GameField = ({ field }) => {
    const winPattern = getWinner(field);
    return (
        <section className={styles.field}>
            {field.map((cell, index) => (
                <FieldCell key={index} cell={cell} index={index} hasWinner={Boolean(winPattern)} />
            ))}
        </section>
    );
};
