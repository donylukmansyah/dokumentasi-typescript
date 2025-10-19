// ! interface di typescript
// ? dalam typescript, interface digunakan untuk mendefinisikan bentuk (shape) dari object. interface mendeskripsikakn properti dan tipe dari suatu object. serta bisa mencakup method dengan interface, kita  dapat memastikan bahwa object memiliki struktur tertentu. "mirip dengan type aliases"
// ? membuat object
const namaPacar = {
    name: 'minju',
    age: 20,
    work: 'model and actress'
};
console.log(namaPacar);
const user = {
    name: 'minju',
    age: 20
    // ? email bersifat opsional, jadi boleh diisi atau tidak
};
console.log(user);
const user2 = {
    name: 'minju',
    age: 20,
    greet() {
        return `hello ${this.name}`;
    }
};
console.log(user2.greet());
const girlFriend = {
    name: 'minju',
    age: 20
};
console.log(girlFriend);
const employee = {
    name: 'minju',
    age: 20,
    employeeId: 1
};
let scores = {
    minju: 80,
    hyewon: 90,
    wonyoung: 100,
};
console.log(scores);
let scores2 = {
    1: 80,
    2: 90,
    3: 100,
};
console.log(scores2);
const add = (a, b) => a + b;
console.log(add(1, 2));
export {};
