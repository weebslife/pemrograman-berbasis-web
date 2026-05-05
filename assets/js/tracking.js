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

document.getElementById('cariBtn').addEventListener('click', function() {
    const nomorDO = document.getElementById('nomorDO').value.trim();
    
    if (!nomorDO) {
        showAlert('Silakan masukkan nomor Delivery Order', 'warning');
        return;
    }
    
    const tracking = dataTracking[nomorDO];
    
    if (tracking) {
        document.getElementById('trackingResult').style.display = 'block';
        document.getElementById('notFound').style.display = 'none';
        
        document.getElementById('resultNomorDO').textContent = tracking.nomorDO;
        document.getElementById('resultNama').textContent = tracking.nama;
        document.getElementById('resultEkspedisi').textContent = tracking.ekspedisi;
        document.getElementById('resultTanggal').textContent = tracking.tanggalKirim;
        document.getElementById('resultPaket').textContent = tracking.paket;
        document.getElementById('resultTotal').textContent = tracking.total;
        
        const statusBadge = document.getElementById('statusBadge');
        statusBadge.textContent = tracking.status;
        statusBadge.className = 'status-badge';
        
        if (tracking.status === 'Dikirim') {
            statusBadge.classList.add('status-delivered');
        } else if (tracking.status === 'Dalam Perjalanan') {
            statusBadge.classList.add('status-transit');
        } else {
            statusBadge.classList.add('status-pending');
        }
        
        const progressFill = document.getElementById('progressFill');
        if (tracking.status === 'Dikirim') {
            progressFill.style.width = '100%';
            progressFill.style.backgroundColor = '#2e7d32';
        } else if (tracking.status === 'Dalam Perjalanan') {
            progressFill.style.width = '50%';
            progressFill.style.backgroundColor = '#e65100';
        } else {
            progressFill.style.width = '25%';
            progressFill.style.backgroundColor = '#1565c0';
        }
        
        const timelineList = document.getElementById('timelineList');
        timelineList.innerHTML = '';
        
        tracking.perjalanan.forEach((item, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-dot ${index === 0 ? 'active' : ''}"></div>
                <div class="timeline-content">
                    <div class="timeline-time">${item.waktu}</div>
                    <div class="timeline-desc">${item.keterangan}</div>
                </div>
            `;
            timelineList.appendChild(timelineItem);
        });
        
    } else {
        document.getElementById('trackingResult').style.display = 'none';
        document.getElementById('notFound').style.display = 'block';
    }
});

document.getElementById('nomorDO').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('cariBtn').click();
    }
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
