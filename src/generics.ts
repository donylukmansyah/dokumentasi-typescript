// ? apa itu generics 
// ? ⁡⁣⁢⁣generics⁡ adalah fitur di typescript yang memungkinkan kita membuat komponen yang bekerja dengan berbagai tipe data, sambil menjaga tipe statis yang kuat.
// ? dengan generics kita dapat menulis kode yang lebih fleksibel, dapat digunakan kembali dan aman secara tipe, tanpa kehilangan informasi tipe

// ? generics sering digunakan pada fungsi, class dan interface untuk memastikan tipe data tetap konsisten, bahkan ketika komponen dipakai untuk berbagai tipe data

// ! mengapa menggunakan generics?
// ? 1. konsistensi tipe: generics menjaga agar tipe tetap konsisten di seluruh aplikasi
// ? 2. kode fleksibel dan reusable: fungsi atau class dapat digunakan dengan tipe data yang berbeda tanpa mengorbankan keamanan tipe.
// ? 3. memperkuat tipe statis: typescript dapat memberikan lebih banyak bantuan tipe selama pengembangan dengan generics.

// ! generics pada fungsi(function)
// ? fungsi dengan generics memungkinkan kita membuat fungsi yang bekerja dengan berbagai tipe data yang tetap aman secara tipe.

function identity<T>(value: T): T { // <T> = generics
    return value;
}

// ? menggunakan fungsi dengan tipe data string
let result1 = identity<string>("hallo typescript");
console.log(result1);

// ? menggunakan fungsi dengan tipe number
let result2 = identity<number>(20);
console.log(result2);

let result3 = identity("hallo typescript"); // ⁢sama aja kaya identity<string>("hallo typescript")
console.log(result3); 



// ? dicontoh diatas, T adalah placeholder untuk tipe yang akan ditentukan saat fungsi dipanggil typescript akan menyimpulkan tipe berdasarkan argumen yang diberikan jika tidak ditentukan secara eksplisit.

// ! generics pada class
// ? kita juga dapat menggunakan generics pada class untuk membuat class yang dapat menangani berbagai tipe.

class Box<T> {
    content: T;

    constructor(content: T) {
        this.content = content;
    }

    getContent(): T {
        return this.content;
    }
}

// ? menggunakan bos dengan tipe data
let numberBox = new Box<number>(10);
console.log(numberBox.getContent());

let stringBox = new Box<string>("hallo");
console.log(stringBox.getContent());

// ! generics pada interface
// ? interface juga dapat memanfaatkan generics untuk membuat tipe yang fleksibel.

interface Pair<K, M> {
    first: K;
    second: M;
}

let pair: Pair<number, string> = {
    first: 1,
    second: "hallo"
}

console.log(pair);

// ! batasan generics (constraints)
// ? kadang-kadang, kita membatasi tipe yang dpat digunakan pada generics. kita bisa menggunakan constraints untuk mengatur batasan pada generics.

function logLength<T extends { length: number }>(item: T): void {
    console.log(item.length);
}

// ? berfungsi dengan string (karena string memiliki properti length)
logLength("hallo");

// ? berfungsi dengan array (karena array memiliki properti length)
logLength([1, 2, 3]);

// ? tidka berfungsi dengan number (karena number tidak memiliki properti length)
// logLength(10); // error


// ! generics pada fungsi dan tipe default
// ? kita juga dapat memberikan tipe default pada generics, sehingga jika tipe tidak disediakan, typescript menggunakan tipe default tersebut.

function createArray<T = string>(length: number, value: T): T[] {
    return Array(length).fill(value);
}

// ? menggunakan tipe data default string
let  strings = createArray(3, "hallo");
console.log(strings);

// ? menggunakan tipe data number
let numbers = createArray<number>(3, 10);
console.log(numbers);



