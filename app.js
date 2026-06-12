/* =============================================
   TASKFLEW - app.js
   Penulis  : [Nama Kamu]
   Deskripsi: Logika utama aplikasi TaskFlow
   Unit     : Struktur Data, Pemrograman
              Terstruktur, Best Practices,
              Debugging, Library Pre-existing
   ============================================= */

// -----------------------------------------------
// BAGIAN 1: STRUKTUR DATA & INISIALISASI
// -----------------------------------------------

/**
 * Struktur data utama aplikasi.
 * Menggunakan Array of Objects untuk menyimpan
 * daftar tugas beserta propertinya.
 *
 * @type {Array<Object>}
 */
let tasks = [];

/**
 * Status filter aktif saat ini.
 * Nilai: 'all' | 'active' | 'done'
 *
 * @type {string}
 */
let currentFilter = 'all';

/**
 * Membuat ID unik untuk setiap tugas.
 * Menggunakan Date.now() sebagai basis —
 * ini adalah penggunaan Library Pre-existing
 * (built-in JavaScript Date object).
 *
 * @returns {string} ID unik berbasis timestamp
 */
function generateId() {
  return 'task-' + Date.now().toString();
}

/**
 * Memformat tanggal menjadi teks relatif.
 * Menggunakan objek Date bawaan JavaScript.
 *
 * @param {number} timestamp - Waktu pembuatan tugas
 * @returns {string} Teks tanggal relatif
 */
function formatDate(timestamp) {
  const now  = new Date();
  const date = new Date(timestamp);

  const nowDay  = now.toDateString();
  const taskDay = date.toDateString();

  // Bandingkan hari menggunakan method toDateString()
  if (nowDay === taskDay) {
    return 'Hari ini';
  }

  // Hitung selisih hari
  const diffMs   = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 1) return 'Kemarin';
  if (diffDays < 7)  return diffDays + ' hari lalu';

  // Format tanggal lengkap jika lebih dari seminggu
  return date.toLocaleDateString('id-ID', {
    day   : '2-digit',
    month : 'short',
  });
}

/**
 * Menyimpan data tasks ke localStorage.
 * Menggunakan JSON.stringify() — Library Pre-existing.
 */
function saveTasks() {
  try {
    localStorage.setItem('taskflow_tasks', JSON.stringify(tasks));
  } catch (error) {
    // Debugging: tangkap error jika localStorage penuh
    console.error('[TaskFlow] Gagal menyimpan data:', error.message);
  }
}

/**
 * Memuat data tasks dari localStorage.
 * Menggunakan JSON.parse() — Library Pre-existing.
 */
function loadTasks() {
  try {
    const stored = localStorage.getItem('taskflow_tasks');

    // Gunakan operator ternary untuk pengecekan null
    tasks = stored ? JSON.parse(stored) : [];

  } catch (error) {
    // Debugging: jika data korup, reset ke array kosong
    console.error('[TaskFlow] Gagal memuat data:', error.message);
    tasks = [];
  }
}

// -----------------------------------------------
// BAGIAN 2: FUNGSI INTI (CRUD)
// -----------------------------------------------

/**
 * Menambah tugas baru ke dalam array tasks.
 * Menerapkan validasi input sebelum menyimpan.
 *
 * @param {string} text - Teks tugas dari input pengguna
 * @returns {boolean} true jika berhasil, false jika gagal
 */
function addTask(text) {
  // Validasi: trim() membuang spasi di awal/akhir
  const trimmed = text.trim();

  if (trimmed === '') {
    showError('Tugas tidak boleh kosong!');
    return false;
  }

  if (trimmed.length > 100) {
    showError('Tugas maksimal 100 karakter!');
    return false;
  }

  // Buat object tugas baru — struktur data Object
  const newTask = {
    id        : generateId(),
    text      : trimmed,
    done      : false,
    createdAt : Date.now(),
  };

  // Tambahkan ke array menggunakan push()
  tasks.push(newTask);

  saveTasks();
  return true;
}

/**
 * Mengubah status tugas antara selesai dan belum.
 * Menggunakan Array.find() — method bawaan JavaScript.
 *
 * @param {string} id - ID tugas yang akan diubah
 */
function toggleTask(id) {
  // Array.find() mencari object pertama yang cocok
  const task = tasks.find(function(t) {
    return t.id === id;
  });

  // Debugging: cek apakah task ditemukan
  if (!task) {
    console.warn('[TaskFlow] toggleTask: ID tidak ditemukan -', id);
    return;
  }

  // Balik nilai boolean
  task.done = !task.done;

  saveTasks();
}

/**
 * Menghapus satu tugas berdasarkan ID.
 * Menggunakan Array.filter() — method bawaan JavaScript.
 *
 * @param {string} id - ID tugas yang akan dihapus
 */
function deleteTask(id) {
  // filter() mengembalikan array BARU tanpa item yang cocok
  tasks = tasks.filter(function(t) {
    return t.id !== id;
  });

  saveTasks();
}

/**
 * Menghapus semua tugas yang sudah selesai.
 * Menggunakan Array.filter() dengan kondisi done === false.
 */
function clearDoneTasks() {
  tasks = tasks.filter(function(t) {
    return t.done === false;
  });

  saveTasks();
}

/**
 * Menyaring tugas berdasarkan filter aktif.
 * Menggunakan struktur kontrol if-else dan Array.filter().
 *
 * @returns {Array<Object>} Array tugas yang sudah disaring
 */
function getFilteredTasks() {
  if (currentFilter === 'active') {
    return tasks.filter(function(t) { return t.done === false; });
  }

  if (currentFilter === 'done') {
    return tasks.filter(function(t) { return t.done === true; });
  }

  // Default: kembalikan semua tugas
  return tasks;
}

/**
 * Menampilkan pesan error di bawah input.
 * Pesan otomatis hilang setelah 2 detik.
 *
 * @param {string} message - Pesan error yang ditampilkan
 */
function showError(message) {
  // Cek apakah elemen error sudah ada
  let errorEl = document.getElementById('errorMsg');

  if (!errorEl) {
    errorEl = document.createElement('p');
    errorEl.id = 'errorMsg';
    errorEl.style.cssText = 'color:#e53e3e; font-size:0.8rem; margin-top:4px;';

    // insertAdjacentElement — DOM method bawaan browser
    const inputArea = document.querySelector('.input-area');
    inputArea.insertAdjacentElement('afterend', errorEl);
  }

  errorEl.textContent = message;

  // setTimeout — fungsi bawaan JavaScript untuk delay
  setTimeout(function() {
    if (errorEl) errorEl.textContent = '';
  }, 2000);
}

// -----------------------------------------------
// BAGIAN 3: RENDER & EVENT LISTENER
// -----------------------------------------------

/**
 * Merender ulang seluruh daftar tugas ke halaman.
 * Fungsi utama yang dipanggil setiap ada perubahan data.
 */
function render() {
  const taskList    = document.getElementById('taskList');
  const taskCounter = document.getElementById('taskCounter');
  const footerInfo  = document.getElementById('footerInfo');
  const filtered    = getFilteredTasks();

  // Kosongkan daftar sebelum diisi ulang
  taskList.innerHTML = '';

  // Tampilkan empty state jika tidak ada tugas
  if (filtered.length === 0) {
    taskList.innerHTML =
      '<li class="empty-state">Tidak ada tugas di sini.</li>';
  } else {

    // Loop setiap tugas — pemrograman terstruktur
    filtered.forEach(function(task) {
      const li = document.createElement('li');
      li.className = 'task-item' + (task.done ? ' done' : '');

      // Checkbox kustom
      const checkbox = document.createElement('div');
      checkbox.className = 'task-checkbox' + (task.done ? ' checked' : '');

      // Simpan ID di dataset — HTML5 data attribute
      checkbox.dataset.id = task.id;

      // Teks tugas
      const span = document.createElement('span');
      span.className   = 'task-text';
      span.textContent = task.text;

      // Tanggal dibuat
      const date = document.createElement('span');
      date.className   = 'task-date';
      date.textContent = formatDate(task.createdAt);

      // Tombol hapus
      const btnDelete = document.createElement('button');
      btnDelete.className   = 'btn-delete';
      btnDelete.textContent = '✕';
      btnDelete.dataset.id  = task.id;

      // Susun elemen ke dalam <li>
      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(date);
      li.appendChild(btnDelete);

      taskList.appendChild(li);
    });
  }

  // Update counter di header
  taskCounter.textContent = tasks.length + ' tugas';

  // Hitung jumlah tugas selesai
  const doneCount = tasks.filter(function(t) {
    return t.done === true;
  }).length;

  footerInfo.textContent =
    doneCount + ' dari ' + tasks.length + ' selesai';
}

// -----------------------------------------------
// EVENT LISTENER
// -----------------------------------------------

/**
 * Tombol Tambah — menambah tugas baru.
 */
document.getElementById('btnAdd').addEventListener('click', function() {
  const input   = document.getElementById('taskInput');
  const berhasil = addTask(input.value);

  if (berhasil) {
    input.value = '';
    input.focus();
    render();
  }
});

/**
 * Input Enter — agar bisa tambah tugas dengan menekan Enter.
 */
document.getElementById('taskInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    document.getElementById('btnAdd').click();
  }
});

/**
 * Tombol Filter — mengganti filter aktif.
 * Menggunakan Event Delegation pada parent element.
 */
document.querySelector('.filter-area').addEventListener('click', function(e) {
  const btn = e.target.closest('.btn-filter');
  if (!btn) return;

  // Update filter
  currentFilter = btn.dataset.filter;

  // Update tampilan tombol aktif
  document.querySelectorAll('.btn-filter').forEach(function(b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');

  render();
});

/**
 * Klik pada daftar tugas — toggle selesai atau hapus.
 * Menggunakan Event Delegation agar efisien.
 */
document.getElementById('taskList').addEventListener('click', function(e) {
  // Cek apakah yang diklik adalah checkbox
  const checkbox = e.target.closest('.task-checkbox');
  if (checkbox) {
    toggleTask(checkbox.dataset.id);
    render();
    return;
  }

  // Cek apakah yang diklik adalah tombol hapus
  const btnDelete = e.target.closest('.btn-delete');
  if (btnDelete) {
    deleteTask(btnDelete.dataset.id);
    render();
  }
});

/**
 * Tombol Hapus Selesai.
 */
document.getElementById('btnClear').addEventListener('click', function() {
  clearDoneTasks();
  render();
});

// -----------------------------------------------
// INISIALISASI APLIKASI
// -----------------------------------------------

/**
 * Jalankan saat halaman pertama kali dimuat.
 * loadTasks() dulu, baru render().
 */
loadTasks();
render();