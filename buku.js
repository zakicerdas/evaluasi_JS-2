let buku =[
{id: 1, judul: "naruto", penulis: "masashi kishimoto", tahun: 2000,  tersedia: true },
{id: 2, judul: "dragonBall", penulis: "akira toriyama", tahun: 1997,  tersedia: true },
{id: 3, judul: "shingeki no kyojin", penulis: "hajime isayama", tahun: 2007,  tersedia: false },
{id: 4, judul: "otonari no tenshi", penulis: "saeki-san", tahun: 2015,  tersedia: false },
{id: 5, judul: "otonari asobi", penulis: "Nekokuro", tahun: 2020,  tersedia: true }
];
export default buku;
//1.fungsi penambahan buku
const nextID =  buku.length+1;
export function addBuku(judul,penulis,tahun) {
  const bukuBaru = {id: nextID, judul, penulis, tahun, tersedia: true};
  buku.push(bukuBaru);
  return bukuBaru;
}
 
//2.fungsi menampilkan semua buku
export function lihatBuku() {
    console.log("------daftar buku------");
 buku.forEach(function({id,judul,penulis,tahun,tersedia}) {
  console.log(`\n ID: ${id} \n judul: ${judul} \n Author: ${penulis} \n tahun terbit: ${tahun} \n tersedia: ${tersedia}`);
});}

//3.mengupdate Buku yang di inginkan bardasarkan id
export function updateBuku(id,dataBaru) {
  let listBuku = buku.findIndex(item => item.id === id);
  if(listBuku){
    buku [listBuku] = {...buku[listBuku], ...dataBaru};
   return buku[listBuku]
  }else{
    return null;
  }
}
//4.menghapus buku berdasarkan Id
export function hapusBuku(id){
    let cariBuku = buku.findIndex(a => a.id === id);
    if(cariBuku !== -1){
      return buku.splice(cariBuku,1)[0];
    }
}




