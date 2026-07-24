import { gameReset } from "../../actions";
import styles from "./reset.module.css";

export const ButtonReset = () => {
    return (
        <button className={`${styles["btn-reset"]} btn`} onClick={gameReset}>
            Начать заново
        </button>
    );
};
