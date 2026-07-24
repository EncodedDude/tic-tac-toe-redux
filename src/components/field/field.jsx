import { FieldCell } from "../field-cell/field-cell";
import styles from "./field.module.css";

export const GameField = ({ field }) => {
    return (
        <section className={styles.field}>
            {field.map((cell, index) => (
                <FieldCell key={index} cell={cell} index={index} />
            ))}
        </section>
    );
};
