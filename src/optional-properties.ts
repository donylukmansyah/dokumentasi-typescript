// ! optional properties, memungkinkan untuk mendefinisikan properti optional pada objek menggunakan optional properties.
// ! ⁡⁣⁣⁢optional properties⁡ adalah ⁡⁣⁣⁢properti yang tidak wajib diisi⁡ pada sebuah objek, dengan kata lain, properti tersebut bisa ada atau tidak ada, tergantung kebutuhan.


// ? contoh
type User = {
    name: string;
    age?: number; // properti optional
    email?: string // properti optional
}

let user1: User = {
    name: "minju"
};
let user2: User = {
    name: "hyewon",
    age: 26
};

let user3: User = {
    name: "wonyoung",
    age: 21,
    email: "wonyoung@.com"
};

console.log(user1);
