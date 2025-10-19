// ! interface di typescript
// ? dalam typescript, interface digunakan untuk mendefinisikan bentuk (shape) dari object. interface mendeskripsikakn properti dan tipe dari suatu object. serta bisa mencakup method dengan interface, kita  dapat memastikan bahwa object memiliki struktur tertentu. "mirip dengan type aliases"

// ? membuat interface
interface Pacar {
    name: string;
    age: number;
    work: string;
}

// ? membuat object
const namaPacar: Pacar = {
    name: 'minju',
    age: 20,
    work: 'model and actress'
}

console.log(namaPacar);

// ? properti yang optional
// ? interface juga mendukung properti opsional menggunakan tanda tanya (?).

interface User {
    name: string;
    age: number;
    email?: string;
}

const user: User = {
    name: 'minju',
    age: 20
    // ? email bersifat opsional, jadi boleh diisi atau tidak
}

console.log(user);

// ? method di dalam interface
// ? selain properti, interface juga bisa mendefinisikan method.

interface User2 {
    name: string;
    age: number;
    isAdmin?: boolean;
    greet(): string;
}

const user2: User2 = {
    name: 'minju',
    age: 20,
    greet() {
        return `hello ${this.name}`;
    }
}

console.log(user2.greet());

// ? menggabungkan interface (interface merging)
// ? typescript memungkinkan penggabungkan interface dengan nama yang sama. properti dari semua deklarasi interface yang memiliki nama yang sama akan digabungkan.

interface Gf {
    name: string;
}

interface Gf { 
    age: number;
}

const girlFriend: Gf = {
    name: 'minju',
    age: 20
}

console.log(girlFriend);

// ? pewarisan interface (inheritance)
// ? interface dapat mewarisi dari interface lain menggunakan kata kunci extends.

interface Person3 {
    name: string;
    age: number;
}

interface Employee extends Person3 {
    employeeId: number;
}

const employee: Employee = {
    name: 'minju',
    age: 20,
    employeeId: 1
}

// ? index signatures
// ? index signatures memungkinkan pembuatan object yang memiliki properti dinamis

interface StudentScores {
    [studentName: string]: number;
}

let scores: StudentScores = {
    minju: 80,
    hyewon: 90,
    wonyoung: 100,
}

console.log(scores);

interface StudentScores2 {
    [studentName: number]: number;
}

let scores2: StudentScores2 = {
    1: 80,
    2: 90,
    3: 100,
}

console.log(scores2);

// ? interface unutk function types
// ? interface juga bisa dgunakan untuk mendefinisikan tipe function:

interface Add {
    (a: number, b: number): number;
}

const add: Add = (a, b) => a + b;

console.log(add(1, 2));


