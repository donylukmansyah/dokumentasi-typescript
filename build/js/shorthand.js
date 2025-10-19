// ! shorthand initialization
// ? ⁡⁣⁣⁢typescript⁡ memungkinkan shorthand untuk menginisialisasi properti langsung dari parameter konstruktor, tanpa mendeklarasikan properti di luar konstruktor.
// ? contoh
class User {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const user = new User("Dony", 21);
const user1 = new User("minju", 21);
console.log(user.age, user1.name);
export {};
