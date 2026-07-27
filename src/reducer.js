import { getWinner } from "./utils/get-winner";

const initialState = {
    currentPlayer: "X",
    field: ["", "", "", "", "", "", "", "", ""],
};

export const rootReducer = (state = initialState, action) => {
    switch (action.type) {
        case "game/reset":
            return initialState;

        case "game/move":
            if (getWinner(state.field)) {
                return state;
            }

            if (state.field[action.payload] !== "") {
                return state;
            }

            if (state.field.every((cell) => cell !== "")) {
                return state;
            }

            return {
                ...state,
                field: state.field.map((cell, index) =>
                    index === action.payload ? state.currentPlayer : cell,
                ),
                currentPlayer: state.currentPlayer === "X" ? "O" : "X",
            };

        default:
            return state;
    }
};
