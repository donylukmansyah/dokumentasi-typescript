// ! ⁡⁣⁣⁢unknown⁡ adalah tipe bawaan di typescript yang digunakan ketika anda tidak tahu tipe data apa yang akan diterima, tipe ini lebih aman dibandingkan dengan any karena memaksa kita untuk melakukan pengecekan tipe sebemum menggunakan nilainya.

let data: unknown;

data = 20;
data = true;

data = 'hallo minju';

// console.log(data.toUpperCase()); // 'data' is of type 'unknown'
if(typeof data === 'string') {
    console.log(data.toUpperCase());
} else {
    console.log('data is not a string');
}

