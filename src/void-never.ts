// ! void dan never
// ? void: tipe return void digunakn ketika fungsi tidak mengembalikan nilai apapun (return value).

// ? contoh void
function sayHello(): void {
    console.log("hello");
};

sayHello();

// ? never: tipe return never digunakan untuk fungsi yang tidak akan pernah kembali atau berakhir, seperti fungsi yang selalu melempar error aatu loop tanpa akhir.

// ? contoh never
function error(message: string): never {
    throw new Error(message);
};

error("minju pacar gwehhh");
