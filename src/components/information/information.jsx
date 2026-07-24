import styles from "./information.module.css";
export const GameInformation = ({ player }) => {
    return (
        <section className={styles["information"]}>
            <h1 className={styles["information__title"]}>Крестики нолики</h1>
            <div className={styles["information__player"]}>Ходит {player}</div>
        </section>
    );
};
