// ! apa itu utility types?
// ? utility types di typescript adalah kumpulan type helpers yang disediakan untuk memodifikasi dan memanipulasi tipe. dengan utility types, kita dapat membuat tipe baru berdasarkan tipe yang sudah ada, tanpa harus menuliskan tipe baru dari awal, mereka berguna untuk menghindari pengulangan kode dan meningkatkan keamanan tipe.
function updateUser(user) {
    // ? memungkinkan untuk hanya mengupdate sebagian properti
    console.log(user);
}
updateUser({ id: 1 });
updateUser({ id: 1, name: "minju", email: "4c4Jl@example.com" });
updateUser({ id: 2, name: "hyewon", email: "naaao@example.com" });
const user = {
    id: 1,
    name: "eunbi",
    email: "eunbi.com"
};
console.log(user);
const user2 = {
    id: 1,
    name: "eunbi",
    email: "eunbi.com"
};
// user2.id = 2; // error
console.log(user2);
const user3 = {
    id: 1,
    name: "wonyoung"
};
console.log(user3);
const user4 = {
    id: 1,
    name: "wonyoung",
};
console.log(user4);
const users = {
    admin: ['minju', 'hyewon'],
    user: ['wonyoung'],
    guest: []
};
console.log(users.admin);
const pacar = 'minju';
console.log(pacar);
const umur = 20;
console.log(umur);
// ! ReturnType <T>
// ? ReturnType menghasilkan tipe dari nilai kembalian (return type) dari fungsi T.
function getUser() {
    return {
        id: 1,
        name: "eunbi",
        email: "eunbi.com"
    };
}
const User6 = getUser();
console.log(User6);
// ! InstanceType <T>
// ? InstanceType menghasilkan tipe dari instance class T.
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const person = new Person("eunbi", 20);
console.log(person);
export {};
// ? kapan menggunakan utility types
// ? utility types digunakan saat kita ingin melakukan modifikasi tipe secara dinamis tanpa mendefinisikan ulang tipe yang sudah ada.
// ? Partial: untuk membuat objek opsional, misalnya fungsi update
// ? Pick atau Omit: untuk membuat tipe dengan subset properti tertentu
// ? Readonly: untuk memastikan objek tidak dapat diubah setelah inisialisasi
// ? Record untuk membuat peta objek dengan kunci tipe tetap 
// ! kesimpulan 
// ? utility type di typescript adalah alat yang sangat kuat untuk memodifikasi dan memanipulasi tipe yang sudah ada dengan cara yang fleksibel dan efisien, dengan menggunakan utility type, dapat menghindari pengulangan kode dan meningkatkan keamanan tipe.
