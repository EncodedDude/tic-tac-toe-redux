const WIN_PATTERNS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

export const getWinner = (field) => {
    return WIN_PATTERNS.find((pattern) => {
        const firstCell = field[pattern[0]];

        return (
            firstCell !== "" &&
            pattern.every((index) => field[index] === firstCell)
        );
    });
};
