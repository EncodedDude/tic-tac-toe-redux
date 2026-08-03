import { hasWinner } from "./utils/has-winner";
import { ACTION_TYPE } from "./constants/ACTION_TYPE";

const initialState = {
    currentPlayer: "X",
    field: ["", "", "", "", "", "", "", "", ""],
    isDraw: false,
    isWin: false,
};

export const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case ACTION_TYPE.GAME_RESET:
            return initialState;

        case ACTION_TYPE.GAME_MOVE: {
            const newField = [...state.field];
            newField[action.payload] = state.currentPlayer;
            const isWin = hasWinner(newField, state.currentPlayer);
            const isDraw = newField.every((cell) => cell !== "");
            const currentPlayer =
                isWin || isDraw
                    ? state.currentPlayer
                    : state.currentPlayer === "X"
                        ? "O"
                        : "X";

            return {
                ...state,
                field: newField,
                currentPlayer,
                isWin,
                isDraw,
            };
        }

        default:
            return state;
    }
};
