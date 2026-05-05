const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (!currentUser) {
    window.location.href = '/';
}

document.getElementById('userName').textContent = currentUser.nama;

const initials = currentUser.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
document.getElementById('userAvatar').textContent = initials;
document.getElementById('profileAvatar').textContent = initials;

document.getElementById('dropdownName').textContent = currentUser.nama;
document.getElementById('dropdownRole').textContent = `${currentUser.role} - ${currentUser.lokasi}`;

document.getElementById('profileName').textContent = currentUser.nama;
document.getElementById('profileEmail').textContent = currentUser.email;
document.getElementById('profileRole').textContent = currentUser.role;
document.getElementById('profileLokasi').textContent = currentUser.lokasi;
document.getElementById('profileId').textContent = `#${currentUser.id}`;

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

document.getElementById('editProfileBtn').addEventListener('click', function() {
    document.getElementById('editModal').style.display = 'block';
    
    document.getElementById('editNama').value = currentUser.nama;
    document.getElementById('editEmail').value = currentUser.email;
    document.getElementById('editRole').value = currentUser.role;
    document.getElementById('editLokasi').value = currentUser.lokasi;
});

document.getElementById('closeEditModal').addEventListener('click', function() {
    document.getElementById('editModal').style.display = 'none';
});

document.getElementById('editProfileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const updatedUser = {
        ...currentUser,
        nama: document.getElementById('editNama').value,
        email: document.getElementById('editEmail').value,
        role: document.getElementById('editRole').value,
        lokasi: document.getElementById('editLokasi').value
    };
    
    const allUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        allUsers[userIndex] = updatedUser;
        localStorage.setItem('customUsers', JSON.stringify(allUsers));
    } else {
        allUsers.push(updatedUser);
        localStorage.setItem('customUsers', JSON.stringify(allUsers));
    }
    
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    showAlert('Profile berhasil diupdate!', 'success');
    document.getElementById('editModal').style.display = 'none';
    
    setTimeout(() => {
        window.location.reload();
    }, 1000);
});

document.getElementById('changePasswordBtn').addEventListener('click', function() {
    showPrompt('Masukkan password lama:', function(oldPassword) {
        if (oldPassword !== currentUser.password) {
            showAlert('Password lama salah!', 'error');
            return;
        }
        
        showPrompt('Masukkan password baru (minimal 6 karakter):', function(newPassword) {
            if (!newPassword || newPassword.length < 6) {
                showAlert('Password minimal 6 karakter', 'warning');
                return;
            }
            
            showPrompt('Konfirmasi password baru:', function(confirmPassword) {
                if (newPassword !== confirmPassword) {
                    showAlert('Password tidak cocok!', 'error');
                    return;
                }
                
                const updatedUser = {
                    ...currentUser,
                    password: newPassword
                };
                
                const allUsers = JSON.parse(localStorage.getItem('customUsers') || '[]');
                const userIndex = allUsers.findIndex(u => u.id === currentUser.id);
                
                if (userIndex !== -1) {
                    allUsers[userIndex] = updatedUser;
                } else {
                    allUsers.push(updatedUser);
                }
                
                localStorage.setItem('customUsers', JSON.stringify(allUsers));
                localStorage.setItem('currentUser', JSON.stringify(updatedUser));
                
                showAlert('Password berhasil diubah!', 'success');
            }, 'Konfirmasi Password', 'password');
        }, 'Password Baru', 'password');
    }, 'Password Lama', 'password');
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
