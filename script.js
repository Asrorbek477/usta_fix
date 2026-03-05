// Mobile menu
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Phone formatting
document.getElementById('tel').addEventListener('input', function(e) {
    let x = e.target.value.replace(/\D/g, '');
    if (x.startsWith('998')) x = x.substring(3);
    x = x.substring(0, 9);
    
    let formatted = '+998';
    if (x.length > 0) formatted += ' ' + x.substring(0, 2);
    if (x.length > 2) formatted += ' ' + x.substring(2, 5);
    if (x.length > 5) formatted += ' ' + x.substring(5, 7);
    if (x.length > 7) formatted += ' ' + x.substring(7, 9);
    
    e.target.value = formatted;
});

// Form submission
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const BOT_TOKEN = '8429972104:AAH1Us4l-K1JnaE-6glGmdAuU2-g160E8h4';
    const CHAT_ID = '7281099411';
    
    const ism = document.getElementById('ism').value.trim();
    const tel = document.getElementById('tel').value.trim();
    const xizmat = document.getElementById('xizmat').value;
    const xabar = document.getElementById('xabar').value.trim();
    
    if (!ism || !tel || !xizmat) {
        alert('Barcha maydonlarni to\'ldiring!');
        return;
    }
    
    const btn = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMessage');
    
    btn.disabled = true;
    btn.textContent = 'Yuborilmoqda...';
    
    const message = `📦 YANGI BUYURTMA\n\nIsm: ${ism}\nTel: ${tel}\nXizmat: ${xizmat}\nXabar: ${xabar || '-'}`;
    
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({chat_id: CHAT_ID, text: message})
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            successMsg.style.display = 'block';
            document.getElementById('orderForm').reset();
            setTimeout(() => successMsg.style.display = 'none', 5000);
        } else {
            alert('Xatolik: ' + data.description);
        }
    })
    .catch(() => alert('Internet aloqasini tekshiring!'))
    .finally(() => {
        btn.disabled = false;
        btn.textContent = 'Yuborish';
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({behavior: 'smooth'});
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#0A192F';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = '#0A192F';
        navbar.style.boxShadow = 'none';
    }
});