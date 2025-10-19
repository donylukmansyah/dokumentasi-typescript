// ? ⁡⁢⁣⁣struktur control typescript === javascript⁡
// ?⁡⁣⁢⁣ strutur kontrol (control flow) ⁡dijavascript dan typescript sama karena typescript pada dasarnya adalah superset dari javascript. ini berarti bahwa ⁡⁣⁢⁣semua fitur dan sintaks javascript dapat digunakan dalam typescript tanpa perubahan⁡, struktur kontrol seperti if-else, switch, for, while, do-while, dan try catch diimplementasikan dengan cara yang identik dikedua bahasa.

// ? conditional statement
let age: number = 20;

if (age >= 17) {
    console.log('anda sudah bisa membuat ktp');
} else {
    console.log('anda belum bisa membuat ktp');
}

// baik di javascript maupun typescript if else bekerja dengan logika yang sama.

let day: string = 'selasa';

switch (day) {
    case 'senin':
        console.log('hari senin');
        break;
    case 'selasa':
        console.log('hari selasa');
        break;
    case 'rabu':
        console.log('hari rabu');
        break;
    default:
        console.log('hari tidak diketahui');
        break;
};

// ? looping statement

// ? for loop
for (let i = 0; i < 10; i++) {
    console.log(i + 1);
}

// ? while loop
let i = 0;
while (i < 10) {
    console.log(i + 1);
    i++;
}

// ? try catch
try {
    throw new Error('error');
} catch (error) {
    if(error instanceof Error) {
        console.log(error.message);
    }
}