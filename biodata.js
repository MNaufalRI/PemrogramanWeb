
// Fungsi untuk mengambil data dari penyimpanan browser dan menampilkannya
function tampilkanBiodata() {
    const dataBiodataDalamJSON = localStorage.getItem('biodataDetail');

    if (dataBiodataDalamJSON) {
        const rincianData = JSON.parse(dataBiodataDalamJSON);
        document.getElementById('namaLengkap').textContent = `: ${rincianData.namaLengkap}`;
        document.getElementById('tempatLahir').textContent = `: ${rincianData.tempatLahir}`;
        document.getElementById('tanggalLahir').textContent = `: ${rincianData.tanggalLahir}`;
        document.getElementById('jenisKelamin').textContent = `: ${rincianData.jenisKelamin}`;
        document.getElementById('agama').textContent = `: ${rincianData.agama}`;
        document.getElementById('kewarganegaraan').textContent = `: ${rincianData.kewarganegaraan}`;
        document.getElementById('status').textContent = `: ${rincianData.status}`;
        document.getElementById('alamat').textContent = `: ${rincianData.alamat}`;
    } 

    else {
        console.error('Data biodata tidak ditemukan di localStorage!');
        document.body.innerHTML = '<h1 class="text-red-500">Gagal memuat data.</h1>';
    }
}

document.addEventListener('DOMContentLoaded', tampilkanBiodata);
// Kurung kurawal berlebih di sini sudah dihapus