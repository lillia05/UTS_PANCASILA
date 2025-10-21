// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Activities Data
const activitiesData = [
    {
        id: 1,
        title: "Gerakan Gotong Royong Penanaman Pohon Mangrove",
        location: "Pantai Labuhan Jukung, Krui",
        date: "15 Desember 2025",
        participants: 25,
        description: "Kegiatan penanaman pohon mangrove untuk mencegah abrasi pantai dan menjaga ekosistem laut.",
        category: "planting",
        icon: "fas fa-seedling",
        image: "mangrove.jpeg"
    },
    {
        id: 2,
        title: "Bersih-bersih Sungai Way Kuripan",
        location: "SungaiWay Kuripan, Way Halim",
        date: "20 Desember 2025",
        participants: 40,
        description: "Aksi pembersihan sungai dari sampah plastik dan limbah untuk menjaga kebersihan air.",
        category: "cleaning",
        icon: "fas fa-broom",
        image: "sungai.jpg"
    },
    {
        id: 3,
        title: "Workshop Daur Ulang Sampah",
        location: "Untung Suropati, Bandar Lampung",
        date: "22 Desember 2025",
        participants: 30,
        description: "Pelatihan membuat kerajinan dari sampah plastik dan kertas untuk mengurangi limbah.",
        category: "recycling",
        icon: "fas fa-recycle",
        image: "daurulang.jpg"
    },
    {
        id: 4,
        title: "Gerakan Penanaman Pohon Bua Bersama",
        location: "Kampung Baru, Bandar Lampung",
        date: "25 Desember 2025",
        participants: 20,
        description: "Menanam pohon buah-buahan di lingkungan pemukiman untuk ketahanan pangan dan udara bersih.",
        category: "planting",
        icon: "fas fa-seedling",
        image: "pohonbuah.jpeg"
    },
    {
        id: 5,
        title: "Gotong Royong Bersih Kampung",
        location: "Jabagabaya, Bandar Lampung",
        date: "28 Desember 2025",
        participants: 50,
        description: "Kerja bakti membersihkan lingkungan kampung dan mengelola sampah organik menjadi kompos.",
        category: "cleaning",
        icon: "fas fa-broom",
        image: "kampung.jpg"
    },
    {
        id: 6,
        title: "Edukasi Lingkungan untuk Anak",
        location: "SD Negeri 01 Bandar Lampung",
        date: "30 Desember 2025",
        participants: 35,
        description: "Mengajarkan anak-anak tentang pentingnya menjaga lingkungan melalui permainan edukatif.",
        category: "education",
        icon: "fas fa-graduation-cap",
        image: "sosialisasi.jpg"
    }
];

// Leaderboard Data
const leaderboardData = [
    { rank: 1, name: "Lekok Indah Lia", location: "Bandar Lampung", points: 1250 },
    { rank: 2, name: "febrina Aulia A", location: "Bandung", points: 1180 },
    { rank: 3, name: "Nadya Arsa", location: "Surabaya", points: 1100 },
    { rank: 4, name: "Clara Monica", location: "Yogyakarta", points: 950 },
    { rank: 5, name: "Dea Delvinata Riyan", location: "Medan", points: 880 },
    { rank: 6, name: "Dina Miftahul Jannah", location: "Semarang", points: 820 },
    { rank: 7, name: "Balqis Anggraini", location: "Makassar", points: 750 },
    { rank: 8, name: "Luciana Azzahra", location: "Palembang", points: 680 },
    { rank: 9, name: "Chesa Gestilia Putri", location: "Bali", points: 620 },
    { rank: 10, name: "Dhea Rahmadona BG", location: "Pontianak", points: 580 }
];

// Initialize Activities
function initializeActivities() {
    const activitiesGrid = document.getElementById('activitiesGrid');
    if (!activitiesGrid) return;

    // Clear existing content
    activitiesGrid.innerHTML = '';

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            displayActivities(filter);
        });
    });

    // Display all activities initially
    displayActivities('all');
}

function displayActivities(filter) {
    const activitiesGrid = document.getElementById('activitiesGrid');
    if (!activitiesGrid) return;

    let filteredActivities = activitiesData;
    if (filter !== 'all') {
        filteredActivities = activitiesData.filter(activity => activity.category === filter);
    }

    activitiesGrid.innerHTML = filteredActivities.map(activity => `
        <div class="activity-card" onclick="window.location.href='${getDetailLink(activity.id)}'" style="cursor: pointer;">
            <div class="activity-image">
                <img src="${activity.image}" alt="${activity.title}" class="activity-bg-image">
                <div class="activity-overlay">
                    <i class="${activity.icon}"></i>
                </div>
            </div>
            <div class="activity-content">
                <h3 class="activity-title">${activity.title}</h3>
                <div class="activity-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${activity.location}</span>
                </div>
                <p class="activity-description">${activity.description}</p>
                <div class="activity-meta">
                    <span class="activity-date">${activity.date}</span>
                    <span class="activity-participants">
                        <i class="fas fa-users"></i>
                        ${activity.participants} peserta
                    </span>
                </div>
                <div class="activity-buttons" onclick="event.stopPropagation()">
                    <button class="join-btn" onclick="joinActivity(${activity.id})">
                        <i class="fas fa-plus"></i> Bergabung
                    </button>
                    <a href="${getDetailLink(activity.id)}" class="detail-btn">
                        <i class="fas fa-info-circle"></i> Detail
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Detail Link Function
function getDetailLink(activityId) {
    const detailLinks = {
        1: 'mangrove.html',
        2: 'sungai.html',
        3: '#', // Workshop Daur Ulang - belum ada halaman detail
        4: '#', // Penanaman Pohon Buah - belum ada halaman detail
        5: '#', // Gotong Royong Kampung - belum ada halaman detail
        6: '#'  // Edukasi Anak - belum ada halaman detail
    };
    return detailLinks[activityId] || '#';
}

// Join Activity Function
function joinActivity(activityId) {
    const activity = activitiesData.find(a => a.id === activityId);
    if (activity) {
        alert(`Terima kasih! Anda telah bergabung dengan kegiatan "${activity.title}". Silakan datang pada tanggal yang telah ditentukan.`);
    }
}

// Initialize Education Tabs
function initializeEducationTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Initialize Leaderboard
function initializeLeaderboard() {
    const leaderboardTable = document.getElementById('leaderboardTable');
    if (!leaderboardTable) return;

    leaderboardTable.innerHTML = leaderboardData.map(participant => `
        <tr>
            <td>
                <span class="rank-badge rank-${participant.rank}">${participant.rank}</span>
            </td>
            <td>${participant.name}</td>
            <td>${participant.location}</td>
            <td><strong>${participant.points}</strong> poin</td>
        </tr>
    `).join('');

    // Add CSS for rank badges
    const style = document.createElement('style');
    style.textContent = `
        .rank-badge {
            display: inline-block;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            text-align: center;
            line-height: 30px;
            font-weight: bold;
            color: white;
        }
        .rank-1 { background: #FFD700; }
        .rank-2 { background: #C0C0C0; }
        .rank-3 { background: #CD7F32; }
        .rank-4, .rank-5, .rank-6, .rank-7, .rank-8, .rank-9, .rank-10 { 
            background: #4a7c59; 
        }
    `;
    document.head.appendChild(style);
}

// Participation Form Handler
function initializeParticipationForm() {
    const form = document.getElementById('participationForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        alert(`Terima kasih ${data.name}! Pendaftaran Anda telah berhasil. Kami akan menghubungi Anda melalui email ${data.email} untuk informasi lebih lanjut.`);
        
        // Reset form
        form.reset();
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.value-card, .activity-card, .tip-card, .pancasila-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeActivities();
    initializeEducationTabs();
    initializeLeaderboard();
    initializeParticipationForm();
    initializeScrollAnimations();
    
    // Add loading animation
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.value-card, .activity-card, .tip-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn, .join-btn, .filter-btn, .tab-btn');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple effect CSS
    const style = document.createElement('style');
    style.textContent = `
        .btn, .join-btn, .filter-btn, .tab-btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add loading state
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add loading CSS
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadingStyle);
