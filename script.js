// 1. Inisialisasi Data dari Local Storage (kalau kosong, buat array kosong [])
let daftarTugas = JSON.parse(localStorage.getItem('cyberTasks')) || [];
let filterSekarang = 'all';

// Gambar list tugas pertama kali saat web dibuka
renderTugas();

// 2. Fungsi Menambah Tugas Baru
document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const teksTugas = document.getElementById('taskInput').value;

    // Masukkan data berupa objek ke dalam Array
    daftarTugas.push({
        id: Date.now(), // ID unik berdasarkan timestamp
        teks: teksTugas,
        sudahSelesai: false
    });

    document.getElementById('taskInput').value = ''; // Kosongkan form
    simpanDanRender();
});

// 3. Fungsi Mengubah Status Tugas (Selesai / Belum)
function toggleTugas(id) {
    daftarTugas = daftarTugas.map(tugas => {
        if (tugas.id === id) {
            return { ...tugas, sudahSelesai: !tugas.sudahSelesai };
        }
        return tugas;
    });
    simpanDanRender();
}

// 4. Fungsi Menghapus Tugas
function hapusTugas(id) {
    daftarTugas = daftarTugas.filter(tugas => tugas.id !== id);
    simpanDanRender();
}

// 5. Fungsi Mengganti Filter Tampilan
function gantiFilter(jenisFilter) {
    filterSekarang = jenisFilter;
    
    // Atur efek visual tombol aktif
    const tombol = document.querySelectorAll('.filter-btn');
    tombol.forEach(btn => btn.classList.remove('active'));
    
    // Cari tombol yang diklik untuk diberi kelas active
    event.target.classList.add('active');

    renderTugas();
}

// 6. Fungsi Sinkronisasi ke Local Storage & Gambar Ulang Layar
function simpanDanRender() {
    localStorage.setItem('cyberTasks', JSON.stringify(daftarTugas));
    
    // Beri efek kilatan status sync di header
    const status = document.getElementById('syncStatus');
    status.innerText = "SYNCING...";
    status.style.color = "#ff00ff";
    
    setTimeout(() => {
        status.innerText = "ONLINE";
        status.style.color = "#00f0ff";
    }, 500);

    renderTugas();
}

// 7. Fungsi Utama untuk Menampilkan List ke HTML sesuai Filter
function renderTugas() {
    const taskListElement = document.getElementById('taskList');
    taskListElement.innerHTML = '';

    // Lakukan filter data sebelum digambar
    let tugasTerfilter = daftarTugas;
    if (filterSekarang === 'active') {
        tugasTerfilter = daftarTugas.filter(tugas => !tugas.sudahSelesai);
    } else if (filterSekarang === 'completed') {
        tugasTerfilter = daftarTugas.filter(tugas => tugas.sudahSelesai);
    }

    // Jika tidak ada tugas
    if (tugasTerfilter.length === 0) {
        taskListElement.innerHTML = `<li style="color: #64748b; font-style: italic;">[No transmissions found under this frequency]</li>`;
        return;
    }

    // Buat elemen HTML untuk setiap baris data
    tugasTerfilter.forEach(tugas => {
        const li = document.createElement('li');
        li.className = `task-item ${tugas.sudahSelesai ? 'completed' : ''}`;

        li.innerHTML = `
            <span class="task-text" onclick="toggleTugas(${tugas.id})">> ${tugas.teks}</span>
            <button class="btn-trash" onclick="hapusTugas(${tugas.id})">PURGE</button>
        `;

        taskListElement.appendChild(li);
    });
}

