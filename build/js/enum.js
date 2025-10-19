// ! ⁡⁣⁣⁢Enum (Enumerasi)⁡ di typescript adalah cara untuk mendefinisikan sekumpulan nilai yang memiliki nama dan biasanya digunakan untuk merepresentasikan data yang terbatas dan tetap, seperti status, arah, atau kode kesalahan. enum memungkinkan anda untuk mendefinisikan nama yang bermakna untuk sekelompok nilai konstan.
// ? contoh 1
var Status;
(function (Status) {
    Status["Active"] = "active";
    Status["Inactive"] = "inactive";
    Status["Pending"] = "pending";
})(Status || (Status = {}));
const userStatus = Status.Active;
console.log(userStatus);
// ? contoh 2
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 1] = "Up";
    Direction[Direction["Down"] = 2] = "Down";
    Direction[Direction["Left"] = 3] = "Left";
    Direction[Direction["Right"] = 4] = "Right";
})(Direction || (Direction = {}));
let move = Direction.Down;
console.log(move);
// ! ⁡⁣⁣⁢const enum⁡ adalah versi khusus dari enum yang dioptimalkan untuk kinerja. kola menggunakan const enum, typescript menghilangkan semua deklarasi enum dihasil kompilasi dan menggantinya langsung dengan nilai enum.
var Direction2;
(function (Direction2) {
    Direction2[Direction2["Up"] = 1] = "Up";
    Direction2[Direction2["Down"] = 2] = "Down";
    Direction2[Direction2["Left"] = 3] = "Left";
    Direction2[Direction2["Right"] = 4] = "Right";
})(Direction2 || (Direction2 = {}));
let move2 = Direction2.Down;
console.log(move2);
export {};
