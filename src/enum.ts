// ! ⁡⁣⁣⁢Enum (Enumerasi)⁡ di typescript adalah cara untuk mendefinisikan sekumpulan nilai yang memiliki nama dan biasanya digunakan untuk merepresentasikan data yang terbatas dan tetap, seperti status, arah, atau kode kesalahan. enum memungkinkan anda untuk mendefinisikan nama yang bermakna untuk sekelompok nilai konstan.

// ? contoh 1
enum Status {
    Active = "active",
    Inactive = "inactive",
    Pending = "pending",
}

const userStatus: Status = Status.Active;
console.log(userStatus);

// ? contoh 2
enum Direction {
    Up = 1, 
    Down,
    Left,
    Right
}

let move: Direction = Direction.Down;
console.log(move);

// ! ⁡⁣⁣⁢const enum⁡ adalah versi khusus dari enum yang dioptimalkan untuk kinerja. kola menggunakan const enum, typescript menghilangkan semua deklarasi enum dihasil kompilasi dan menggantinya langsung dengan nilai enum.

const enum Direction2 {
    Up = 1, 
    Down,
    Left,
    Right
}

let move2: Direction2 = Direction2.Down;
console.log(move2);