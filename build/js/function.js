// ? fungsi (function), dalam typescript bisa didefinisikan dengan tipe data pada parameter dan nilai kembali (return value).
// ? contoh
function pacar(nama) {
    return `hallo ini pacar saya ${nama}`;
}
console.log(pacar('minju'));
// ? parameter optional, dengan menambahkan tanya tanya (?) setelah nama parameter
function greet(name, age) {
    if (age) {
        return `hello ${name}, you are ${age} years old`;
    }
    else {
        return `hello ${name}`;
    }
}
console.log(greet('minju'));
console.log(greet('minju', 24));
// ? parameter default, parameter yang memilii nilai awal jika tidak diberikan argumen.
function gf(name = 'minju', age) {
    if (age) {
        return `hallo ini pacar saya ${name} umur saya ${age}`;
    }
    else {
        return `hallo ini pacar saya ${name}`;
    }
}
console.log(gf());
console.log(gf('hyewon'));
console.log(gf(undefined, 24));
export {};
