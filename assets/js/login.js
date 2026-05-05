function getAllUsers() {
    const customUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
    return [...dataPengguna, ...customUsers];
}

const currentUser = localStorage.getItem('currentUser');
if (currentUser) {
    window.location.href = '/dashboard/';
}

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const allUsers = getAllUsers();
    const user = allUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = '/dashboard/';
    } else {
        showAlert('Email/password yang Anda masukkan salah', 'error', 'Login Gagal');
    }
});

const lupaPasswordBtn = document.getElementById('lupaPasswordBtn');
const daftarBtn = document.getElementById('daftarBtn');
const lupaPasswordModal = document.getElementById('lupaPasswordModal');
const daftarModal = document.getElementById('daftarModal');
const closeBtns = document.querySelectorAll('.close');

lupaPasswordBtn.addEventListener('click', function(e) {
    e.preventDefault();
    lupaPasswordModal.style.display = 'block';
});

daftarBtn.addEventListener('click', function(e) {
    e.preventDefault();
    daftarModal.style.display = 'block';
});

closeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const modalId = this.getAttribute('data-modal');
        document.getElementById(modalId).style.display = 'none';
    });
});

window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

document.getElementById('lupaPasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('emailReset').value;
    
    
    const allUsers = getAllUsers();
    const userIndex = allUsers.findIndex(u => u.email === email);
    
    
    if (userIndex === -1) {
        showAlert('Email tidak ditemukan dalam sistem', 'error', 'Email Tidak Ditemukan');
        return;
    }
    
    lupaPasswordModal.style.display = 'none';
    document.getElementById('lupaPasswordForm').reset();
    
    
    showPrompt('Masukkan password baru (minimal 6 karakter):', function(newPassword) {
        
        if (!newPassword || newPassword.length < 6) {
            showAlert('Password minimal 6 karakter', 'warning', 'Password Terlalu Pendek');
            return;
        }
        
        
        showPrompt('Konfirmasi password baru:', function(confirmPassword) {
            
            if (newPassword !== confirmPassword) {
                showAlert('Password tidak cocok!', 'error', 'Password Tidak Cocok');
                return;
            }
            
            resetPassword(userIndex, allUsers, newPassword);
        }, 'Konfirmasi Password', 'password');
    }, 'Password Baru', 'password');
});

function resetPassword(userIndex, allUsers, newPassword) {
    
    const user = allUsers[userIndex];
    
    if (userIndex < dataPengguna.length) {
        const customUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
        const updatedUser = {...user, password: newPassword};
        customUsers.push(updatedUser);
        localStorage.setItem('customUsers', JSON.stringify(customUsers));
    } else {
        const customUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
        const customIndex = userIndex - dataPengguna.length;
        customUsers[customIndex].password = newPassword;
        localStorage.setItem('customUsers', JSON.stringify(customUsers));
    }
    
    setTimeout(function() {
        showAlert('Password berhasil diubah! Silakan login dengan password baru.', 'success', 'Reset Password Berhasil');
    }, 300);
}

document.getElementById('daftarForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nama = document.getElementById('namaDaftar').value;
    const email = document.getElementById('emailDaftar').value;
    const password = document.getElementById('passwordDaftar').value;
    const confirmPassword = document.getElementById('confirmPasswordDaftar').value;
    const role = document.getElementById('roleDaftar').value;
    const lokasi = document.getElementById('lokasiDaftar').value;
    
    if (password !== confirmPassword) {
        showAlert('Password dan konfirmasi password tidak cocok!', 'error', 'Registrasi Gagal');
        return;
    }
    
    const allUsers = getAllUsers();
    const existingUser = allUsers.find(u => u.email === email);
    
    if (existingUser) {
        showAlert('Email sudah terdaftar! Gunakan email lain.', 'warning', 'Email Sudah Terdaftar');
        return;
    }
    
    const customUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
    const newUser = {
        id: Date.now(),
        nama: nama,
        email: email,
        password: password,
        role: role,
        lokasi: lokasi
    };
    
    customUsers.push(newUser);
    localStorage.setItem('customUsers', JSON.stringify(customUsers));
    
    daftarModal.style.display = 'none';
    this.reset();
    
    showAlert('Pendaftaran berhasil untuk ' + nama + '! Silakan login dengan email: ' + email, 'success', 'Registrasi Berhasil');
});
