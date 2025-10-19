// ? ⁡⁣⁣⁢tipe data dasar⁡ di typescript
// ? typescript memiliki tipe data dasar yang serupa dengan javascript, tetapi dengan dukungan tipe statis yang lebih kuat, selain itu typescript bisa menentukan tipe data variabel secara otomatis melalui type inference atau secara eksplisist dengan type annotations

// ! ⁡⁣⁣⁢type inference:⁡ typescript secara otomatis mendeteksi tipe data berdasarkan nilai awal typescript
let text = "Hello World";
console.log(text);

// ! ⁡⁣⁣⁢type annotations:⁡ kita bisa menetapkan tipedata secara eksplisit
let text1: string = "minju";
console.log(text1);

let pacar: string = "minju";
let age: number = 20;
let isMarried: boolean = true;
let hasil = `hallo ini pacar saya ${pacar} umur saya ${age} dan saya sudah menikah ${isMarried}`;
console.log(hasil);

// ? type annotations, tipe data: string, number dan boolean 

// ? string: Untuk menyimpan teks
let name: string = "minju";

// ? number: Untuk menyimpan angka
let age1: number = 20;

// ? boolean: Untuk menyimpan nilai true atau false
let isMarried1: boolean = true;

// ? tipe data: array, tupple

// ? array: Untuk menyimpan kumpulan data dengan tipe data yang sama
let names: string[] = ["minju", "satu", "dua", "tiga"];
let ages: number[] = [20, 21, 22, 23];

// ? tupple: Untuk menyimpan array dengan jumlah elemen tetap dan tipe data yang berbeda.
let person: [string, number, boolean] = ["minju", 20, true];

console.log(names, ages, person);

// ? tipe data: any
// ? di typescript, salah satu fitur yang sering digunakan untuk menagani situasi dimana tipe data tidak diketahui secaar pasti adalah tipe data any, ini memungkinkan variabel untuk menampung nilai dari tipe data apa aja.
let anyType: any;
anyType = "minju";
anyType = 20;
anyType = true;
anyType = {name: "minju"};

console.log(anyType);

// ? ⁡⁢⁣⁣kapan menggunakan tipe data any?⁡
// ? 1. tidak tahu tipe data yang akan digunakan pada variabel atau nilai yang diproses secara dinamis.
// ? 2. sedang melakukan migrasi dari javascript ke typescript, dan tipe tipe tertentu belum ditentukan dengan jelas.
// ? 3. terdapat situasi di mana anda bekerja dengan data dari sumber eksternal seperti API dan tipe data tidak dapat diprediksi.

function logValue(value: any) {
    console.log(value);
}

logValue("minju");
logValue(20);
logValue(true);
logValue({name: "minju"});

// ? resiko penggunaan any
// ? penggunaan any dapat menyebabkan hilangnya manfaat utama typescript, yaitu keamanan tipe, karena typescript tidak lagi melakukan pengecekan tipe data variabel bertipe any, hal ini biasanya menyebabkan runtime error.
// ? contoh 
// let randomValue: any = 'this is a string'
// console.log(randomValue.toFixed(2));


// ? tipe data union types dan literal types
// ? ⁡⁣⁣⁢union types⁡: digunakan ketika sebuah variabel bisa memiliki lebih dari satu tipe data.

let id: string | number;
id = "minju";
id = 20;

let arr: (string | number)[] = ["minju", 20];

// ? ⁡⁣⁣⁢literal types⁡: digunakan untuk membatasi variabel agar hanya bisa menyimpan nilai tertentu
let status: "active" | "inactive";
status = "active";
status = "inactive";
console.log(status);