// ! apa itu utility types?
// ? utility types di typescript adalah kumpulan type helpers yang disediakan untuk memodifikasi dan memanipulasi tipe. dengan utility types, kita dapat membuat tipe baru berdasarkan tipe yang sudah ada, tanpa harus menuliskan tipe baru dari awal, mereka berguna untuk menghindari pengulangan kode dan meningkatkan keamanan tipe.

// ! partial <T>
// ? membuat semua properti dari tipe T menjadi optional. ini berguna saat kita ingin bekerja dengan objek yang mungkin hanya memiliki sebagai dari properti yang dibutuhkan.

// ? contoh 

interface User {
    id: number;
    name: string;
    email: string;
}

function updateUser(user: Partial<User>) {
    // ? memungkinkan untuk hanya mengupdate sebagian properti
    console.log(user);
}

updateUser({ id: 1 });
updateUser({ id: 1 , name: "minju", email: "4c4Jl@example.com" });
updateUser({ id: 2 , name: "hyewon", email: "naaao@example.com" });

// ! Required<T>
// ? kebalikan dari Partial, utility type Required menjadikan semua prroperti pada tipe T sebagai properti yang wajib (tidak boleh undefined).

interface User2 {
    id?: number;
    name?: string;
    email?: string;
}

const user: Required<User2> = {
    id: 1,
    name: "eunbi",
    email: "eunbi.com"
}

console.log(user);

// ! readonly <T>
// ? utility type readonly menjadikan semua properti dari tipe T hanya baca (read only), artinya kita tidak bisa mengubah nilainya setelah diinisialisasi.

interface User3 {
    id: number;
    name: string;
    email: string;
}

const user2: Readonly<User3> = {
    id: 1,
    name: "eunbi",
    email: "eunbi.com"
}
// user2.id = 2; // error
console.log(user2);

// ! pick <T, K>
// ? pick memungkinkan kita untuk memilih subset dari properti yang ada pada tipe T.

interface User4 {
    id: number;
    name: string;
    email: string;
}

type UserInfo = Pick<User4, "id" | "name">;

const user3: UserInfo = {
    id: 1,
    name: "wonyoung"
}

console.log(user3);

// ! omit <T, K>
// ? omit berfungsi kebalikan dari Pick. ini menghapus properti tertentu dari tipe T.

interface User5 {
    id: number;
    name: string;
    email: string;
}

type UserWithOutEmail = Omit<User5, "email">;

const user4: UserWithOutEmail = {
    id: 1,
    name: "wonyoung",
}

console.log(user4);

// ! Record <K, T>
// ? Record digunakan untuk membuat tipe objek dimana kunci (K) dipetakan ke nilai dari tipe tertentu (T).

type UserRoles = "admin" | "user" | "guest";

const users: Record<UserRoles, string[]> =  {
    admin: ['minju', 'hyewon'],
    user: ['wonyoung'],
    guest: []
};

console.log(users.admin);

// ! Extract <T, U>
// ? Extract menghasilkan tipe yang hanya mengandung elemen dari T yang juga ada dalam tipe U.

type StringOrNumber = string | number;

type StringOnly = Extract<StringOrNumber, string>; // hasilnya string

const pacar: StringOnly = 'minju';
console.log(pacar);

// ! Exclude <T, U>
// ? Exclude kebalikan dari Extract, ini menghasilkan tipe yang menghapus elemen dari T yang juga ada dalam tipe U.

type StringOrNumber1 = string | number;
type NumberOnly = Exclude<StringOrNumber1, string>; // hasilnya number

const umur: NumberOnly = 20;
console.log(umur);

// ! NonNullable <T>
// ? utility type ini menghilangkan null dan undefined dari tipe T.

type NullableString = string | null | undefined;

type NonNullableString = NonNullable<NullableString>; // hasilnya string

// ! ReturnType <T>
// ? ReturnType menghasilkan tipe dari nilai kembalian (return type) dari fungsi T.

function getUser() {
    return {
        id: 1,
        name: "eunbi",
        email: "eunbi.com"
    }
}

type User6 = ReturnType<typeof getUser>;
const User6: User6 = getUser();
console.log(User6);

// ! InstanceType <T>
// ? InstanceType menghasilkan tipe dari instance class T.

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

type PersonType = InstanceType<typeof Person>;
const person: PersonType = new Person("eunbi", 20);
console.log(person);

// ? kapan menggunakan utility types
// ? utility types digunakan saat kita ingin melakukan modifikasi tipe secara dinamis tanpa mendefinisikan ulang tipe yang sudah ada.

// ? Partial: untuk membuat objek opsional, misalnya fungsi update
// ? Pick atau Omit: untuk membuat tipe dengan subset properti tertentu
// ? Readonly: untuk memastikan objek tidak dapat diubah setelah inisialisasi
// ? Record untuk membuat peta objek dengan kunci tipe tetap 

// ! kesimpulan 
// ? utility type di typescript adalah alat yang sangat kuat untuk memodifikasi dan memanipulasi tipe yang sudah ada dengan cara yang fleksibel dan efisien, dengan menggunakan utility type, dapat menghindari pengulangan kode dan meningkatkan keamanan tipe.