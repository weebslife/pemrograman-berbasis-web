const currentUser = JSON.parse(localStorage.getItem('currentUser'));

if (!currentUser) {
    window.location.href = '/';
}

document.getElementById('userName').textContent = currentUser.nama;
document.getElementById('userRole').textContent = `${currentUser.role} - ${currentUser.lokasi}`;

const initials = currentUser.nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
document.getElementById('userAvatar').textContent = initials;

function getGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour >= 5 && hour < 11) {
        greeting = 'Selamat Pagi';
    } else if (hour >= 11 && hour < 15) {
        greeting = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
        greeting = 'Selamat Sore';
    } else {
        greeting = 'Selamat Malam';
    }
    
    return `${greeting}, ${currentUser.nama}!`;
}

document.getElementById('greeting').textContent = getGreeting();

const userProfileBtn = document.getElementById('userProfileBtn');
const profileDropdown = document.getElementById('profileDropdown');

document.getElementById('dropdownName').textContent = currentUser.nama;
document.getElementById('dropdownRole').textContent = `${currentUser.role} - ${currentUser.lokasi}`;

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
