// ! ⁡⁣⁢⁣overloading fungsi⁡⁡, memungkinkan kita mendefinisikan beberapa fungsi dengan nama yang sama tetapi tipe parameter yang berbeda, dalam typescript, kita bisa mencapai ini dengan mendefinisikan beberapa signature fungsi.
// ? overload implementation
function combine(a, b) {
    if (typeof a === 'string' && typeof b === 'string') {
        return a + b;
    }
    else if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    ;
}
console.log(combine('minju', 'minju'));
console.log(combine(20, 20));
export {};
