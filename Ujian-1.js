class AkunBank {
    #saldo;

    constructor(nama, pin, saldo) {
        this.nama = nama;
        this.pin = pin;
        this.#saldo = saldo;
    }

    tarikTunai(inputPin, jumlah) {
        if (inputPin === this.pin) {
            if (this.#saldo >= jumlah) {
                this.#saldo -= jumlah;
                console.log(`Berhasil! Sisa saldo ${this.nama}: ${this.#saldo}`);
            } else {
                console.log("Saldo kurang.");
            }
        } else {
            console.log("PIN Salah!");
        }
    }

    getSaldo() {
        return this.#saldo;
    }
}
    
const akun = new AkunBank("Joshua", 1234, 500000); 
akun.tarikTunai(1234, 100000); // Berhasil 
// console.log(akun.#saldo); // Error: Private field 
console.log(akun.getSaldo()); // Benar

//  "Apa bahaya jika saldo tidak dibuat private?”  bahaya jika saldo tidak dibuat private adalah bahwa siapa pun yang memiliki akses ke objek akun dapat langsung memanipulasi saldo tanpa melalui metode yang telah ditentukan, seperti tarikTunai. Hal ini dapat menyebabkan manipulasi data, kesalahan perhitungan, dan potensi penyalahgunaan dana. Dengan membuat saldo private, kita memastikan bahwa hanya metode yang diizinkan yang dapat mengubah nilai saldo, sehingga meningkatkan keamanan dan integritas data.    

