console.error("Memorandum of Understanding (MOU) Evaluasi Mingguan JavaScriptPerjanjian Integritas Akademik")
import buku from "./buku.js"
import { addBuku, lihatBuku, updateBuku, hapusBuku} from "./buku.js";

//1.tambah buku
console.log(addBuku("jujutsu kaisen", "gege akutami", 2020));
//2.lihat buku
lihatBuku()
//3. update buku
updateBuku(6, {judul: "jujur kasian"});
lihatBuku()
//4.hapus buku
hapusBuku(2)
lihatBuku()


