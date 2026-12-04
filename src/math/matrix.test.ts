import { createMatrix, LUWrapper, matrix, matrixMul } from "./matrix";

function printMatrix(A: matrix) {
    for (let i = 0; i<A.rows; i++) {
        console.log(A.entries[i]);
    }
}

describe("LUWrapper", () => {
    test.each([
        {
            name: "1x1 matrix",
            A: [
                [5]
            ],
            expectedL: [
                [1]
            ],
            expectedU: [
                [5]
            ]
        },
        {
            name: "2x2 matrix",
            A: [
                [2, 4],
                [4, 10]
            ],
            expectedL: [
                [1, 0],
                [2, 1]
            ],
            expectedU: [
                [2, 4],
                [0, 2]
            ]
        },
        {
            name: "3x3 matrix",
            A: [
                [1, 2, 3],
                [2, 5, 8],
                [3, 8, 14]
            ],
            expectedL: [
                [1, 0, 0],
                [2, 1, 0],
                [3, 2, 1]
            ],
            expectedU: [
                [1, 2, 3],
                [0, 1, 2],
                [0, 0, 1]
            ]
        },
        {
            name: "matrix with negative entries",
            A: [
                [-2, 4],
                [4, -10]
            ],
            expectedL: [
                [1, 0],
                [-2, 1]
            ],
            expectedU: [
                [-2, 4],
                [0, -2]
            ]
        },
        {
            name: "matrix with fractional entries",
            A: [
                [2, 1],
                [1, 1]
            ],
            expectedL: [
                [1, 0],
                [0.5, 1]
            ],
            expectedU: [
                [2, 1],
                [0, 0.5]
            ]
        }
    ])("$name", ({ A, expectedL, expectedU }) => {
        const original = createMatrix(A);
        const [L, U] = LUWrapper(original);

        console.log("\nL:");
        printMatrix(L);

        console.log("\nU:");
        printMatrix(U);

        const reconstructed = matrixMul(L, U);

        console.log("\nL × U:");
        printMatrix(reconstructed);

        console.log("\nOriginal A:");
        printMatrix(original);

        expect(L.entries).toEqual(expectedL);
        expect(U.entries).toEqual(expectedU);
        expect(reconstructed.entries).toEqual(A);
    });
});