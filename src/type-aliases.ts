// ? ⁡⁣⁣⁢type aliases⁡
// ? typescript memungkinkan kita untuk mendefinisikan alias untuk tipe data yang kompleks atau panjang menggunakan keyword type. alih alih menulis ulang tipe yang sama berulang kali, kita bisa memberikan nama alias utnuk tipe tersebut dan menggunakannya diberbagai tempat.

// ? contoh 1 type aliases
type ID = string | number;

let id1: ID;
id1 = "minju";
id1 = 20;

// ? contoh 2 type aliases, object
type Person = {
    name: string;
    age: number;
    isMarried: boolean;
};

let person1: Person = {
    name: "minju",
    age: 20,
    isMarried: true,
};

console.log(person1.name);