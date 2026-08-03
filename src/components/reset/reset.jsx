import { gameReset } from "../../actions";
import { appStore } from "../../store";
import styles from "./reset.module.css";

export const ButtonReset = () => {
    return (
        <button className={`${styles["btn-reset"]} btn`} onClick={() => appStore.dispatch(gameReset())}>
            Начать заново
        </button>
    );
};
