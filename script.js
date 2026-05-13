// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger) {
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        nav.classList.toggle('open');
        document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            nav.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offset = target.offsetTop - 80;
            window.scrollTo({ top: offset, behavior: 'smooth' });
        }
    });
});

// Валидация формы
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        const required = form.querySelectorAll('[required]');
        let valid = true;
        required.forEach(field => {
            if (!field.value.trim()) {
                valid = false;
                field.style.borderColor = '#ff4444';
                setTimeout(() => field.style.borderColor = '', 2000);
            }
        });
        if (!valid) {
            e.preventDefault();
            alert('Заполните все обязательные поля');
        }
    });
});

// Активный пункт меню
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav a').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
});

console.log('%cDesignNow', 'font-size:18px;font-weight:bold;color:#fff;');