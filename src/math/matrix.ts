export class matrix {
    entries: number[][];
    rows: number;
    cols: number;

    constructor() {
        this.entries = [[]];
        this.rows = 0;
        this.cols = 0;
    }

    addEntry(entry: number): void {
        this.entries[this.rows].push(entry);
    }

    addRow(): void {
        this.entries.push([]);
        this.rows++;
    }

    replace(entry: number, row: number, col: number) {
        this.entries[row][col] = entry === 0 ? 0 : entry;
    }

    access(row: number, col: number): number {
        return this.entries[row][col];
    }

    row(row: number): number[] {
        let arr: number[] = [];
        for (let i = 0; i<this.cols; i++) {
            let num = this.access(row, i);
            arr.push(num);
        }

        return arr;
    }
    
    col(col: number): number[] {
        let arr: number[] = [];
        for (let i = 0; i<this.rows; i++) {
            let num = this.access(i, col);
            arr.push(num);
        }
        return arr;
    }

    finalize(): void {
        this.cols = this.entries[0].length;

        if (this.entries[this.rows].length === 0) {
            this.entries.pop();
        }
    }
}


export function matrixMul(A: matrix, B: matrix): matrix {
    const C = new matrix();

    for (let i = 0; i < A.rows; i++) {
        for (let j = 0; j < B.cols; j++) {
            let c = 0;

            for (let k = 0; k < A.cols; k++) {
                const a = A.access(i, k);
                const b = B.access(k, j);

                c += a * b;
            }

            C.addEntry(c);
        }

        C.addRow();
    }

    C.finalize();

    return C;
}


function matrixAdd(A: matrix, B: matrix): matrix {
    const C = new matrix();
    for (let i = 0; i<A.rows; i++) {
        for (let j = 0; j<A.cols; j++) {
            const a = A.access(i,j);
            const b = B.access(i,j);
            const c = a + b;
            C.addEntry(c);
        }
        C.addRow();
    }
    C.finalize();
    return C;
}

function matrixSub(A: matrix, B: matrix): matrix {
    const C = new matrix();
    for (let i = 0; i<A.rows; i++) {
        for (let j = 0; j<A.cols; j++) {
            const a = A.access(i,j);
            const b = B.access(i,j);
            const c = a - b;
            C.addEntry(c);
        }
        C.addRow();
    }
    C.finalize();
    return C;
}


export function matrixCopy(A: matrix): matrix {
    const C = new matrix();
    for (let i = 0; i<A.rows; i++) {
        for (let j = 0; j<A.cols; j++) {
            const a = A.access(i,j);
            C.addEntry(a);
        }
        C.addRow();
    }
    C.finalize();
    return C;
}

function zeroMatrix(rows: number, cols: number): matrix {
    const C = new matrix();

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            C.addEntry(0);
        }
        C.addRow();
    }

    C.finalize();
    return C;
}

export function createMatrix(entries: number[][]): matrix {
    const Matrix = new matrix();

    for (const row of entries) {
        for (const entry of row) {
            Matrix.addEntry(entry);
        }

        Matrix.addRow();
    }

    Matrix.finalize();
    return Matrix;
}

function charPoly(A: matrix): string {
    // Placeholder: does not calculate the characteristic polynomial yet.
    return "hi";
}


export function det(A: matrix): number {
    const[L,U] = LUWrapper(A);
    let det = 1;
    for (let i = 0; i<A.rows; i++) {
        det *= L.access(i,i);
        det *= U.access(i,i);
    }
    
    return det;
}


function rowReduce(A: matrix): (matrix | number)[] {
    const C = matrixCopy(A);
    let out_arr: (matrix | number)[] = [];
    out_arr.push(C);

    let start_index = 0;
    while (start_index < C.rows) {

        let k = C.access(start_index, start_index);
        let row = C.row(start_index);

        /* This should not be needed anymore
        for (let i = 0; i<C.cols; i++) {
            let new_entry = C.access(start_index, i);
            row.push(new_entry);
        }
        */
        for (let i = start_index+1; i < C.rows; i++) {
            let m = C.access(i, start_index);     // Find out the multiple
            out_arr.push(m/k);

            for (let j = 0; j<C.cols; j++) {
                let new_entry = C.access(i,j) - row[j]*m/k;
                C.replace(new_entry, i, j);
            }
        }

        start_index++;
    }
    return out_arr;
}


function refWrapper(A: matrix): matrix {
    let arr = rowReduce(A);
    const B = arr[0] as matrix;
    return B;
}


function rref(A: matrix): matrix {
    // Not implemented yet, maybe we should if needed.

    return A;
}


export function LUWrapper(A:matrix): matrix[] {
    let arr = rowReduce(A);
    const U = arr[0] as matrix;
    const L = zeroMatrix(A.rows, A.cols);

    let funny_index = 1;
    let row = 0
    let col = 0

    for (let i = 0; i<A.rows; i++) {
        L.replace(1,i,i);
    }

    while (funny_index < arr.length) {

        for (let i = row+1; i <A.rows;i++) {
            L.replace(arr[funny_index] as number, i, col);
            funny_index++;
        }

        row++;
        col++;
    }

    const out_arr = [];
    out_arr.push(L);
    out_arr.push(U);

    return out_arr;
}


export function inverseMatrix(A: matrix): matrix {
    const [L, U] = LUWrapper(A);

    const n = A.rows;
    const inverse = zeroMatrix(n, n);
    const I = zeroMatrix(n,n);
    for (let i = 0; i<n; i++) {
        I.replace(1,i,i);
    }

    for (let col = 0; col < n; col++) {
        // Get the identity column
        const b = I.col(col);

        // Solve Lz = b
        const y = forwardPass(L, b);

        // Solve Ux = z
        const x = backwardPass(U, y);

        // Store x as a column of the inverse
        for (let row = 0; row < n; row++) {
            inverse.replace(x[row], row, col);
        }
    }

    return inverse;
}


function forwardPass(L: matrix, b: number[]): number[] {

    const n = L.rows;
    const z: number[] = [];

    //LZ = I

    for (let i = 0; i < n; i++) {
        let sum = 0;

        for (let j = 0; j < i; j++) {
            sum += L.access(i, j) * z[j];
        }

        z[i] = (b[i] - sum) / L.access(i, i);
    }

    return z;

}

function backwardPass(U: matrix, z:number[]): number[] {
    const n = U.rows;
    const x: number[] = new Array(n);

    // UX = Z

    for (let i = n - 1; i >= 0; i--) {
        let sum = 0;

        for (let j = i + 1; j < n; j++) {
            sum += U.access(i, j) * x[j];
        }

        x[i] = (z[i] - sum) / U.access(i, i);
    }

    return x;
}

function printMatrix(A: matrix) {
    for (let i = 0; i<A.rows; i++) {
        console.log(A.entries[i]);
    }
}