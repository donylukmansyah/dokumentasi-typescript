// ? ⁡⁣⁣⁢OOP (Object oriented programming)⁡
// ? typescript memperluas kemampuan javascript dengan menambahkan fitur fitur OOP, seperti class, inheritance, modifiers (pubic, private, protected), interfaces, dan abstract class, dengan OOP, peembangan aplikasi menjadi lebih terstruktur, modular, dan mudah untuk dikelola.

// ? class dan constructor
// ? ⁡⁣⁣⁢class⁡ adalah cetak biru(blueprint) untuk membuat object, didalam class, kita bisa mendefinisikan properti dan motode, ⁡⁣⁣⁢constructor⁡ adalah method khusus yang digunakan untuk menginisialisasi object baru ketika class diinstansiasi.

class Product {
    name: string;
    price: number;
    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
    displayProduct(): void {
        console.log(`Product: ${this.name}, Price: ${this.price} Ribu`);
    }
}

const Product1 = new Product("toko baju", 20); // instansiasi
// Product1.displayProduct();

// ? Inheritace (pewarisan)
// ? ⁡⁣⁣⁢inheritance⁡ memungkinkan kita untuk ⁡⁣⁣⁢membuat class baru yang mewarisi properti dan metode dari class lain⁡. class yang mewarisi disebut subclass, dan class yang diwarisi disebut superclass.

// ? contoh 
class Electronic extends Product { // subclass
    brand: string;
    constructor(name: string, price: number, brand: string) {
        super(name, price); // memanggil constructor superclass
        this.brand = brand;
    }

    displayProduct(): void {
        super.displayProduct(); // memanggil metode superclass
        console.log(`Brand: ${this.brand}`);
    }
}

const Product2 = new Electronic("toko baju", 20, "nike"); // instansiasi
Product2.displayProduct();


class Hewan {
    name: string;
    jenis: string;
    warna?: string;
    constructor(name: string, jenis: string, warna?: string) {
        this.name = name;
        this.jenis = jenis;
        this.warna = warna;
    }

    makan(): void {
        console.log(`${this.name} sedang makan, jenis ${this.jenis} ${this.warna ? `warna ${this.warna}` : ''}`);
    }
}

class Kucing extends Hewan {
    constructor(name: string, jenis: string, warna?: string) {
        super(name, jenis, warna);
    }

    suara(): void {
        console.log('meongggggg')
    }
}

const kucing = new Kucing('jio', 'kucing');
kucing.makan();
kucing.suara();

// ? public, private, protected, dan readonly modifiers
// ? modifiers digunakan untuk mengatur visibilitas properti dan metode dalam class typescript menyediakanbeberapa modifier:

// ? Public
// ? Private
// ? Protected
// ? Readonly

// ? public (default)
// ? properti atau metode yang ditandai dengan public (atau tanpa modifier) dapat diakses dari mana saja

class Example {
    public name: string;

    constructor(name: string) {
        this.name = name;
    }
}

const ex = new Example('jio');
console.log(ex.name);

// ? private 
// ? properti atau method yang diberi modifier private hanya bisa diakses didalam class itu sediri.

class Example2 {
    private id: number;
    constructor(id: number) {
        this.id = id
    }

    displayId(): void {
        console.log(this.id);
    }
}

const ex2 = new Example2(1);
ex2.displayId();

// ? protected
// ? protected serupa dengan private, tetapi properti/method dapat diakses oleh class turunan (subclass)

class Parent {
    protected parentProperty: string = "protected parent";

    displayParentProperty(): void {
        console.log(this.parentProperty);
    }
}

class Child extends Parent {
    displayChildProperty(): void {
        console.log(this.parentProperty);
    }
}

const child = new Child();
child.displayParentProperty();
child.displayChildProperty();

// ? readonly
// ? readonly digunakan agar properti tidak bisa diubah setelah diinisialisasi, berguna untuk data yang sifatnya tetap seperti ID, username, atau creation date.

class User {
    readonly name: string; // hanya bisa diisi sekali (saat deklarasi atau di constructor)
    age: number;

    constructor(name: string, age: number) {
        this.name = name; // ✅ boleh di sini
        this.age = age;
    }

    updateAge(newAge: number) {
        this.age = newAge; // ✅ bisa diubah
        // this.name = "Baru"; ❌ error — readonly tidak bisa diubah
    }
}

const user = new User("Dony", 21);
console.log(user.name); // "Dony"
user.age = 22; // ✅
// user.name = "Lukman"; // ❌ Error


// ! shorthand initialization
// ? ⁡⁣⁣⁢typescript⁡ memungkinkan shorthand untuk menginisialisasi properti langsung dari parameter konstruktor, tanpa mendeklarasikan properti di luar konstruktor.

// ? contoh
class User2 {
    constructor(public name: string, public age: number) {}
}

const user4 = new User2("Dony", 21);
const user1 = new User2("minju", 21);

console.log(user1.age, user4.name);

// ? polymorphism
// ? memungkinkan method yang sama digunakan dengan cara berbeda pada kelas yang berbeda polimorfism bisa dicapai melalui method overriding(mengubah implementasi method dari superclass disubclass).

class Animal {
    makeSound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Dog barks");
    }
}

const dog = new Dog();
dog.makeSound();

// ? static methods & properties
// ? kelas dapat memiliki method dan properti statis yang tidak terikat pada instance(instansiasi), tetapi pada kelas itu sendiri.

class Calcuator {
    static pi: number = 3.14;

    static calculateArea(radius: number): number {
        return this.pi * radius * radius;
    }
}

console.log(Calcuator.pi);
console.log(Calcuator.calculateArea(5));

// ? getters dan setters
// ? method khusus yang digunakan untuk mengakses dan memodifikasi properti sercara terkendali. mereka digunakan untuk menyembunyikan detail implementasi.

class Person {
    private _age: number;

    constructor(_age: number) {
        this._age = _age;
    }

    // ? getter untuk membaca nilai _ag
    get age(): number {
        return this._age;
    }

    set age(newAge: number) {
        if (newAge > 0) {
            this._age = newAge;
        } else {
            console.log("Invalid age");
        }
    }
}

const person = new Person(24);
console.log(person.age); // Output: 24
person.age = 25;
console.log(person.age); // Output: 25

// ? abstract class
// ? abstract class adalah class yang tidak bisa diinstansiasi langsung. abstract class biasanya digunakan sebagai template untuk class turunan. class turunan harus mengimplementasikan method abstrak yang didefinisikan di abstract class.

abstract class Animal2 {
    abstract makeSound(): void;  // method abstrak

    move(): void {
        console.log("Animal is moving");
    }
}

class Dog2 extends Animal2 {
    makeSound(): void {
        console.log("Dog barks");
    }
}

const dog2 = new Dog2();
dog2.makeSound();
dog2.move();