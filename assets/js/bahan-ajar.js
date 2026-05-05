const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (!currentUser) {
    window.location.href = '/';
}

document.getElementById('userName').textContent = currentUser.nama;

const initials = currentUser.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
document.getElementById('userAvatar').textContent = initials;

document.getElementById('dropdownName').textContent = currentUser.nama;
document.getElementById('dropdownRole').textContent = `${currentUser.role} - ${currentUser.lokasi}`;

const userProfileBtn = document.getElementById('userProfileBtn');
const profileDropdown = document.getElementById('profileDropdown');

userProfileBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    profileDropdown.classList.toggle('show');
    userProfileBtn.classList.toggle('active');
});

document.addEventListener('click', function(e) {
    if (!profileDropdown.contains(e.target) && !userProfileBtn.contains(e.target)) {
        profileDropdown.classList.remove('show');
        userProfileBtn.classList.remove('active');
    }
});

document.getElementById('logoutBtn').addEventListener('click', function() {
    profileDropdown.classList.remove('show');
    showConfirm('Apakah Anda yakin ingin logout?', function() {
        localStorage.removeItem('currentUser');
        window.location.href = '/';
    }, 'Konfirmasi Logout');
});

function getAllBahanAjar() {
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    return [...dataBahanAjar, ...customBahanAjar];
}

function updateStats() {
    const allBahanAjar = getAllBahanAjar();
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    
    const totalStok = allBahanAjar.reduce((sum, item) => sum + item.stok, 0);
    
    document.getElementById('totalBahanAjar').textContent = allBahanAjar.length;
    document.getElementById('totalStok').textContent = totalStok.toLocaleString();
    document.getElementById('totalCustom').textContent = customBahanAjar.length;
}

function tampilkanBahanAjar() {
    const stokGrid = document.getElementById('stokGrid');
    stokGrid.innerHTML = '';
    
    const allBahanAjar = getAllBahanAjar();
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    
    allBahanAjar.forEach((item, index) => {
        const card = document.createElement('div');
        const isCustom = index >= dataBahanAjar.length;
        card.className = isCustom ? 'stok-card stok-card-custom' : 'stok-card';
        
        let statusClass = '';
        let statusText = '';
        if (item.stok > 300) {
            statusClass = 'stok-aman';
            statusText = 'Stok Aman';
        } else if (item.stok > 150) {
            statusClass = 'stok-sedang';
            statusText = 'Stok Sedang';
        } else {
            statusClass = 'stok-rendah';
            statusText = 'Stok Rendah';
        }
        
        const actionsHtml = isCustom ? `
            <div class="stok-card-actions">
                <button class="btn-edit" onclick="editBahanAjar(${index - dataBahanAjar.length})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn-delete" onclick="deleteBahanAjar(${index - dataBahanAjar.length})"><i class="fas fa-trash"></i> Hapus</button>
            </div>
        ` : '';
        
        const coverSrc = item.cover.startsWith('data:image') ? item.cover : `../${item.cover}`;
        
        card.innerHTML = `
            <div class="stok-cover">
                <img src="${coverSrc}" alt="${item.namaBarang}" onerror="this.src='../assets/img/ut-logo.png'">
            </div>
            <div class="stok-info">
                <h3>${item.namaBarang}</h3>
                <div class="stok-detail">
                    <p><strong>Kode:</strong> ${item.kodeBarang}</p>
                    <p><strong>Lokasi:</strong> ${item.kodeLokasi}</p>
                    <p><strong>Jenis:</strong> ${item.jenisBarang}</p>
                    <p><strong>Edisi:</strong> ${item.edisi}</p>
                    <p class="stok-jumlah ${statusClass}">
                        <strong>Stok:</strong> ${item.stok} unit
                        <span class="stok-badge">${statusText}</span>
                    </p>
                </div>
                ${actionsHtml}
            </div>
        `;
        
        stokGrid.appendChild(card);
    });
    
    updateStats();
}

function deleteBahanAjar(index) {
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    const item = customBahanAjar[index];
    
    showConfirm(`Apakah Anda yakin ingin menghapus "${item.namaBarang}"?`, function() {
        customBahanAjar.splice(index, 1);
        localStorage.setItem('customBahanAjar', JSON.stringify(customBahanAjar));
        tampilkanBahanAjar();
        showAlert('Bahan ajar berhasil dihapus!', 'success');
    }, 'Konfirmasi Hapus');
}

function editBahanAjar(index) {
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    const item = customBahanAjar[index];
    
    document.getElementById('kodeLokasi').value = item.kodeLokasi;
    document.getElementById('kodeBarang').value = item.kodeBarang;
    document.getElementById('namaBarang').value = item.namaBarang;
    document.getElementById('jenisBarang').value = item.jenisBarang;
    document.getElementById('edisi').value = item.edisi;
    document.getElementById('stok').value = item.stok;
    
    if (item.cover && item.cover.startsWith('data:image')) {
        uploadedImageData = item.cover;
        imagePreview.innerHTML = `
            <img src="${uploadedImageData}" alt="Preview">
            <button type="button" class="image-preview-remove" onclick="removeImage()">
                <i class="fas fa-times"></i>
            </button>
        `;
        imagePreview.classList.add('show');
        fileNameSpan.textContent = 'Gambar saat ini';
    }
    
    document.getElementById('kodeBarang').disabled = true;
    
    const form = document.getElementById('tambahForm');
    form.dataset.editIndex = index;
    
    document.querySelector('#tambahModal h2').textContent = 'Edit Bahan Ajar';
    tambahModal.style.display = 'block';
}

tampilkanBahanAjar();

const tambahBtn = document.getElementById('tambahBtn');
const tambahModal = document.getElementById('tambahModal');
const closeModal = document.getElementById('closeModal');

tambahBtn.addEventListener('click', function() {
    tambahModal.style.display = 'block';
});

closeModal.addEventListener('click', function() {
    tambahModal.style.display = 'none';
    document.getElementById('tambahForm').reset();
    document.getElementById('kodeBarang').disabled = false;
    document.querySelector('#tambahModal h2').textContent = 'Tambah Bahan Ajar Baru';
    delete document.getElementById('tambahForm').dataset.editIndex;
    removeImage();
});

window.addEventListener('click', function(e) {
    if (e.target === tambahModal) {
        tambahModal.style.display = 'none';
        document.getElementById('tambahForm').reset();
        document.getElementById('kodeBarang').disabled = false;
        document.querySelector('#tambahModal h2').textContent = 'Tambah Bahan Ajar Baru';
        delete document.getElementById('tambahForm').dataset.editIndex;
        removeImage();
    }
});

let uploadedImageData = null;

function resizeAndCompressImage(file, maxWidth = 800, maxHeight = 800, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                if (width > height) {
                    if (width > maxWidth) {
                        height *= maxWidth / width;
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width *= maxHeight / height;
                        height = maxHeight;
                    }
                }
                
                canvas.width = width;
                canvas.height = height;
                
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedBase64);
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

const coverFileInput = document.getElementById('coverFile');
const fileNameSpan = document.getElementById('fileName');
const imagePreview = document.getElementById('imagePreview');

coverFileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    
    if (file) {
        if (!file.type.startsWith('image/')) {
            showAlert('File harus berupa gambar!', 'error', 'File Tidak Valid');
            return;
        }
        
        if (file.size > 5 * 1024 * 1024) {
            showAlert('Ukuran file maksimal 5MB!', 'warning', 'File Terlalu Besar');
            return;
        }
        
        fileNameSpan.textContent = 'Memproses gambar...';
        
        resizeAndCompressImage(file, 800, 800, 0.7)
            .then(compressedBase64 => {
                uploadedImageData = compressedBase64;
                fileNameSpan.textContent = file.name;
                
                imagePreview.innerHTML = `
                    <img src="${uploadedImageData}" alt="Preview">
                    <button type="button" class="image-preview-remove" onclick="removeImage()">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                imagePreview.classList.add('show');
            })
            .catch(error => {
                console.error('Error processing image:', error);
                showAlert('Gagal memproses gambar. Silakan coba lagi.', 'error', 'Error');
                fileNameSpan.textContent = 'Pilih gambar atau drag & drop';
            });
    }
});

window.removeImage = function() {
    uploadedImageData = null;
    coverFileInput.value = '';
    fileNameSpan.textContent = 'Pilih gambar atau drag & drop';
    imagePreview.innerHTML = '';
    imagePreview.classList.remove('show');
};

document.getElementById('tambahForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const kodeBarang = document.getElementById('kodeBarang').value;
    const editIndex = this.dataset.editIndex;
    
    if (editIndex === undefined) {
        const allBahanAjar = getAllBahanAjar();
        const existingItem = allBahanAjar.find(item => item.kodeBarang === kodeBarang);
        
        if (existingItem) {
            showAlert('Kode barang sudah ada! Gunakan kode yang berbeda.', 'warning');
            return;
        }
    }
    
    const bahanAjarData = {
        kodeLokasi: document.getElementById('kodeLokasi').value,
        kodeBarang: kodeBarang,
        namaBarang: document.getElementById('namaBarang').value,
        jenisBarang: document.getElementById('jenisBarang').value,
        edisi: document.getElementById('edisi').value,
        stok: parseInt(document.getElementById('stok').value),
        cover: uploadedImageData || 'assets/img/ut-logo.png'
    };
    
    const customBahanAjar = JSON.parse(localStorage.getItem('customBahanAjar') || '[]');
    
    if (editIndex !== undefined) {
        customBahanAjar[editIndex] = bahanAjarData;
        localStorage.setItem('customBahanAjar', JSON.stringify(customBahanAjar));
        showAlert('Bahan ajar berhasil diupdate!', 'success');
        delete this.dataset.editIndex;
    } else {
        customBahanAjar.push(bahanAjarData);
        localStorage.setItem('customBahanAjar', JSON.stringify(customBahanAjar));
        showAlert('Bahan ajar berhasil ditambahkan dan disimpan!', 'success');
    }
    
    tampilkanBahanAjar();
    
    tambahModal.style.display = 'none';
    this.reset();
    document.getElementById('kodeBarang').disabled = false;
    document.querySelector('#tambahModal h2').textContent = 'Tambah Bahan Ajar Baru';
    removeImage();
});

document.getElementById('resetBtn').addEventListener('click', function() {
    showConfirm('Apakah Anda yakin ingin menghapus semua data custom bahan ajar? Data default tidak akan terhapus.', function() {
        localStorage.removeItem('customBahanAjar');
        tampilkanBahanAjar();
        showAlert('Semua data custom berhasil dihapus!', 'success');
    }, 'Reset Data Custom');
});

const hamburgerMenu = document.getElementById('hamburgerMenu');
const navMenu = document.getElementById('navMenu');

if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = this.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

document.querySelectorAll('.nav-item.dropdown > .nav-link').forEach(function(dropdownBtn) {
    dropdownBtn.addEventListener('click', function(e) {
        if (window.innerWidth <= 1080) {
            e.preventDefault();
            const parentItem = this.parentElement;
            const wasActive = parentItem.classList.contains('active');
            
            document.querySelectorAll('.nav-item.dropdown').forEach(function(item) {
                item.classList.remove('active');
            });
            
            if (!wasActive) {
                parentItem.classList.add('active');
            }
        }
    });
});
