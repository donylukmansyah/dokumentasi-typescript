// ! ⁡⁣⁢⁣overloading fungsi⁡⁡, memungkinkan kita mendefinisikan beberapa fungsi dengan nama yang sama tetapi tipe parameter yang berbeda, dalam typescript, kita bisa mencapai ini dengan mendefinisikan beberapa signature fungsi.

// ? misalnya, kita ingin membuat fungsi yang dapat menambahkan dua angka atau menggabungkan dua string:

// ? overload signatures
function combine(a: number, b: number): number;
function combine(a: string, b: string): string;

// ? overload implementation
function combine(a: any, b: any) {
    if(typeof a === 'string' && typeof b === 'string') {
        return a + b;
    } else if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    };
}

console.log(combine('minju', 'minju'));
console.log(combine(20, 20));
