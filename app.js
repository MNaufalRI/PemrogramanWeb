
// Biodata
const dataPribadi = {
    nama: "Muhammad Naufal Rifyan Ilham",
    jabatan: "Mahasiswa",
    fotoProfil: "images/FotoProfil.jpg",
    deskripsi: "Saya adalah seorang mahasiswa dari Universitas Mulawarman, jurusan Informatika. Saya selalu antusias untuk belajar hal hal mengenai teknologi dan menerapkannya dalam proyek-proyek nyata.",
    rincian: {
        namaLengkap: "Muhammad Naufal Rifyan Ilham",
        tempatLahir: "Sengata",
        tanggalLahir: "24 Agustus 2006",
        jenisKelamin: "Laki-laki",
        agama: "Islam",
        kewarganegaraan: "Indonesia",
        status: "Belum Menikah",
        alamat: "Jl. Perjuangan 03, Sempaja Selatan"
    },

    // Keahlian
    daftarKeahlian: ["Python", "C++", "JavaScript", "HTML5", "CSS3", "UI/UX Design"],

    // Portofolio
    daftarKarya: [{
        judul: "KomikVerse",
        deskripsi: "Web Baca Komik Hasil Projek Praktikum.",
        gambar: "images/Komikverse.png"
    }],
    kontak: {
        email: "mnaufal2408@gmail.com",
        linkedin: "https://linkedin.com/in/muhammad-naufal-r-i-665128384/",
        github: "https://github.com/MNaufalRI"
    }
};

// Fungsi ini bertugas untuk menampilkan semua data ke halaman HTML
function tampilkanHalaman() {

    document.getElementById('nav-nama').textContent = dataPribadi.nama.split(' ')[1];
    document.getElementById('header-nama').textContent = dataPribadi.nama;
    document.getElementById('header-jabatan').textContent = dataPribadi.jabatan;

    document.getElementById('profile-pic').src = dataPribadi.fotoProfil;
    document.getElementById('deskripsi').textContent = dataPribadi.deskripsi;
    document.getElementById('ringkasan-ttl').textContent = `${dataPribadi.rincian.tempatLahir}, ${dataPribadi.rincian.tanggalLahir}`;
    document.getElementById('ringkasan-domisili').textContent = dataPribadi.rincian.alamat;

    // Bagian Keahlian
    const wadahKeahlian = document.getElementById('skills-grid');
    wadahKeahlian.innerHTML = dataPribadi.daftarKeahlian.map(keahlian =>
        `<span class="bg-sky-100 text-sky-800 text-sm font-semibold px-4 py-2 rounded-full shadow-sm">${keahlian}</span>`
    ).join('');

    // Bagian Portofolio
    const wadahPortofolio = document.getElementById('portfolio-grid');
    wadahPortofolio.innerHTML = dataPribadi.daftarKarya.map(karya => `
        <div class="w-full max-w-sm bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
            <img src="${karya.gambar}" class="w-full h-48 object-cover" alt="${karya.judul}">
            <div class="p-6">
                <h5 class="text-xl font-bold text-slate-800">${karya.judul}</h5>
                <p class="text-slate-600 mt-2">${karya.deskripsi}</p>
            </div>
        </div>
    `).join('');

    // Bagian Kontak
    const wadahKontak = document.getElementById('contact-links');
    wadahKontak.innerHTML = `
        <a href="mailto:${dataPribadi.kontak.email}" class="bg-sky-500 text-white font-bold py-2 px-5 rounded-lg hover:bg-sky-600 transition-all transform hover:scale-105"><i class="bi bi-envelope-fill mr-2"></i>Email</a>
        <a href="${dataPribadi.kontak.linkedin}" target="_blank" class="bg-sky-500 text-white font-bold py-2 px-5 rounded-lg hover:bg-sky-600 transition-all transform hover:scale-105"><i class="bi bi-linkedin mr-2"></i>LinkedIn</a>
        <a href="${dataPribadi.kontak.github}" target="_blank" class="bg-slate-700 text-white font-bold py-2 px-5 rounded-lg hover:bg-slate-800 transition-all transform hover:scale-105"><i class="bi bi-github mr-2"></i>GitHub</a>
    `;
    
    // Footer
    document.getElementById('footer-nama').textContent = dataPribadi.nama;
    document.getElementById('copyright-year').textContent = new Date().getFullYear();
}

// Fungsi ini untuk mengatur semua tombol agar bisa diklik
function aturFungsiTombol() {
    const tombolBiodata = document.getElementById('btn-biodata');
    tombolBiodata.addEventListener('click', () => {
        localStorage.setItem('biodataDetail', JSON.stringify(dataPribadi.rincian));
        window.open('biodata.html', '_blank');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    tampilkanHalaman();
    aturFungsiTombol();
});