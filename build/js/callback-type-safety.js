// ? fungsi callback dengan type safety
// ? ⁡⁣⁣⁢callback ⁡adalah fungsi yang dilewatkan sebagai argumen ke fungsi lain dan dipanggil pada waktu tertentu. dengan typescript, kita bisa menambahkan ⁡⁣⁣⁢type safety ⁡pada callback untuk memastikan bahwa tipe data yang digunakan sesuai dengan yang diharapkan.
// ? contoh
function processData(data, callback) {
    data.forEach(callback);
}
function longItem(item) {
    console.log(item * 2);
}
processData([1, 2, 3, 4, 5], longItem);
processData([1, 2, 3, 4, 5], (item) => {
    console.log(item * 2);
});
export {};
