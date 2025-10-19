// ? ⁡⁣⁣⁢type assertion⁡ adalah cara untuk memberi tahu compiler bahwa kita lebih tahu mengenai tipe dari sebuah nilai dibandingkan apa yang typescript inferensikan. type assertio ndigunakan untuk mengubah tipe data secara eksplisit tanpa melakukan konversi data diruntime.

// ? ⁡⁣⁢⁣contoh sintaks ada dua⁡
// ? 1. menggunakan sintaks angle-bracket (< >)
let someValue: unknown = 'hallo kim minju!!';

let strLength: string = (<string>someValue).toUpperCase();

console.log(strLength);
// pada contoh diatas, kita memberitahu typescript bahwa someValue sebenernya bertipe string, sehinga kita bisa memanggil properti length pada variabel tersebut.

// ? 2. menggunakan sintaks (as) keyword
let nama: unknown = 'kim minju';

let strLength1: number = (nama as string).length;

console.log(strLength1);

// ? ⁡⁣⁢⁣kapan menggunakan type assertion⁡
// ? saat typescript tidak bisa inferensi(menyimpulkan secara otomatis) tipe data baik, misalnya ketika tipe variabel adalah any.
// ? saat menggunakan API atau library yang mengembalikan tipe umum, tapi kita yakin dengan tipe yang spesifik (⁡⁣⁣⁢misalnya saat memanipulasi elemen DOM⁡)

const myImage = document.getElementById('myImage') as HTMLImageElement;

myImage.src = 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387';

