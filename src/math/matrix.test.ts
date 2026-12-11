import {
    createMatrix,
    det,
    inverseMatrix,
    matrix,
    matrixMul
} from "./matrix";

function printMatrix(A: matrix) {
    for (let i = 0; i < A.rows; i++) {
        console.log(A.entries[i]);
    }
}

describe("inverseMatrix", () => {
    test.each([
        {
            name: "1x1 matrix",
            A: [
                [5]
            ],
            expectedInverse: [
                [0.2]
            ]
        },
        {
            name: "2x2 matrix",
            A: [
                [2, 4],
                [4, 10]
            ],
            expectedInverse: [
                [2.5, -1],
                [-1, 0.5]
            ]
        },
        {
            name: "3x3 matrix",
            A: [
                [1, 2, 3],
                [2, 5, 8],
                [3, 8, 14]
            ],
            expectedInverse: [
                [6, -4, 1],
                [-4, 5, -2],
                [1, -2, 1]
            ]
        },
        {
            name: "matrix with negative entries",
            A: [
                [-2, 4],
                [4, -10]
            ],
            expectedInverse: [
                [-2.5, -1],
                [-1, -0.5]
            ]
        },
        {
            name: "matrix with fractional entries",
            A: [
                [2, 1],
                [1, 1]
            ],
            expectedInverse: [
                [1, -1],
                [-1, 2]
            ]
        }
    ])("$name", ({ A, expectedInverse }) => {
        const original = createMatrix(A);
        const inverse = inverseMatrix(original);

        console.log("\nOriginal A:");
        printMatrix(original);

        console.log("\nInverse A⁻¹:");
        printMatrix(inverse);

        const reconstructed = matrixMul(original, inverse);

        console.log("\nA × A⁻¹:");
        printMatrix(reconstructed);

        expect(inverse.entries).toEqual(expectedInverse);

        // Verify that A × A⁻¹ = I
        expect(reconstructed.entries).toEqual(
            createMatrix(
                A.map((_, i) =>
                    A.map((_, j) => i === j ? 1 : 0)
                )
            ).entries
        );
    });
});

describe("det", () => {
    test.each([
        {
            name: "1x1 matrix",
            A: [
                [5]
            ],
            expectedDet: 5
        },
        {
            name: "2x2 matrix",
            A: [
                [2, 4],
                [4, 10]
            ],
            expectedDet: 4
        },
        {
            name: "3x3 matrix",
            A: [
                [1, 2, 3],
                [2, 5, 8],
                [3, 8, 14]
            ],
            expectedDet: 1
        },
        {
            name: "matrix with negative entries",
            A: [
                [-2, 4],
                [4, -10]
            ],
            expectedDet: 4
        },
        {
            name: "matrix with fractional entries",
            A: [
                [2, 1],
                [1, 1]
            ],
            expectedDet: 1
        },
        {
            name: "matrix with zero determinant",
            A: [
                [1, 2],
                [2, 4]
            ],
            expectedDet: 0
        }
    ])("$name", ({ A, expectedDet }) => {
        const original = createMatrix(A);
        const determinant = det(original);

        console.log("\nOriginal A:");
        printMatrix(original);

        console.log("\nDeterminant:");
        console.log(determinant);

        expect(determinant).toBe(expectedDet);
    });
});