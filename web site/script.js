// ====== 1. ثوابت التسعير والعملة (SAME) ======
const FIXED_PRICE = 55; 
const CURRENCY_SYMBOL = '$'; 

// ====== 2. كائن الترجمة (Languages Object) (UPDATED) ======
const translations = {
    'en': {
        'page-title': 'ZakiX // Modern Digital Solutions',
        'nav-home': 'Home', 'nav-tech': 'Expertise', 'nav-pricing': 'Pricing', 'nav-cta': 'GET STARTED', 
        'hero-greeting': 'Digital Engineering & Strategy', 
        'hero-title': 'BUILDING THE NEXT GENERATION OF WEB.', 
        'hero-subtitle': 'Bespoke digital architecture where function dictates form. Optimized for the elite.',
        'hero-cta': 'REQUEST A QUOTE',
        'tech-header': 'CORE ARCHITECTURAL SERVICES', 
        'focus-header': 'OUR ENGAGEMENT PROMISE',
        'focus-1-title': 'DIRECT ACCESS', 'focus-1-text': 'Rapid, dedicated communication via Telegram for streamlined project execution.',
        'focus-2-title': 'ABSOLUTE DISCRETION', 'focus-2-text': 'Your privacy is non-negotiable. Full confidentiality is guaranteed (NDA ready).',
        'focus-3-title': 'TRANSPARENT FEE', 'focus-3-text': 'A clear, non-complex initial fee secures your place on the project schedule.',
        'calc-header': 'START YOUR PROJECT NOW.', 'service-name': 'THE INITIAL FEE PACKAGE',
        'total-due-label': 'STARTING AT:', 'negotiable-note': 'This fee covers initial consultation and architecture blueprinting. Full quotes are provided after detailed scoping.',
        'checkout-btn': 'CONTACT ZakiX', 'footer-text': '© 2025 ZakiX. All rights reserved.'
    },
    'ru': {
        'page-title': 'ZakiX // Современные Цифровые Решения',
        'nav-home': 'Главная', 'nav-tech': 'Экспертиза', 'nav-pricing': 'Цены', 'nav-cta': 'НАЧАТЬ', 
        'hero-greeting': 'Цифровое Проектирование и Стратегия', 
        'hero-title': 'СОЗДАНИЕ СЛЕДУЮЩЕГО ПОКОЛЕНИЯ WEB.',
        'hero-subtitle': 'Индивидуальная цифровая архитектура, где функция диктует форму. Оптимизировано для элиты.',
        'hero-cta': 'ЗАПРОСИТЬ СМЕТУ',
        'tech-header': 'ОСНОВНЫЕ АРХИТЕКТУРНЫЕ УСЛУГИ', 
        'focus-header': 'НАШИ ОБЕЩАНИЯ ВЗАИМОДЕЙСТВИЯ',
        'focus-1-title': 'ПРЯМОЙ ДОСТУП', 'focus-1-text': 'Быстрое, выделенное общение через Telegram для оптимизированного выполнения проекта.',
        'focus-2-title': 'АБСОЛЮТНАЯ КОНФИДЕНЦИАЛЬНОСТЬ', 'focus-2-text': 'Ваша конфиденциальность не подлежит обсуждению. Полная гарантия конфиденциальности (NDA готов).',
        'focus-3-title': 'ПРОЗРАЧНЫЙ СБОР', 'focus-3-text': 'Четкий, несложный первоначальный сбор обеспечивает ваше место в графике проекта.',
        'calc-header': 'НАЧНИТЕ ВАШ ПРОЕКТ СЕЙЧАС.', 'service-name': 'ПАКЕТ ПЕРВОНАЧАЛЬНОГО СБОРА',
        'total-due-label': 'НАЧИНАЯ С:', 'negotiable-note': 'Этот сбор покрывает первоначальную консультацию и разработку архитектуры. Полные сметы предоставляются после детального анализа.',
        'checkout-btn': 'СВЯЗАТЬСЯ С ZakiX', 'footer-text': '© 2025 ZakiX. Все права защищены.'
    }
};

// ====== 3. تحديث شريط التقدم (SAME) ======
function updateProgressBar() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    const progressBar = document.getElementById("progressBar");
    if (progressBar) {
        progressBar.style.width = scrolled + "%";
    }
}


// ====== 4. وظيفة تحديث السعر والعملة (SAME) ======
function updatePriceDisplay(symbol, price) {
    const displayElement = document.getElementById('total-due-display');
    if (displayElement) {
        displayElement.innerText = `${symbol}${price}`;
    }
}

// ====== 5. وظيفة الترجمة الفورية (SAME) ======
function changeLanguage(lang) {
    document.documentElement.dir = 'ltr'; 
    document.documentElement.lang = lang; 

    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            element.innerText = translations[lang][key];
        }
    });
    
    updatePriceDisplay(CURRENCY_SYMBOL, FIXED_PRICE); 
}

// ====== 6. وظيفة محاكاة ScrollReveal (SAME) ======
function scrollRevealEffect() {
    const elements = document.querySelectorAll('[data-scroll="fade-up"]');
    
    elements.forEach(element => {
        const rect = element.getBoundingClientRect();
        
        // حساب الـ Delay إن وجد
        const delayAttribute = element.style.getPropertyValue('--delay');
        const delayValue = delayAttribute ? parseFloat(delayAttribute.replace('s', '')) * 1000 : 0;

        if (rect.top < window.innerHeight * 0.85 && rect.bottom > 0) { 
            // تطبيق التأثير مع التأخير
            setTimeout(() => {
                element.style.opacity = 1;
                element.style.transform = 'translateY(0)';
            }, delayValue);
        }
    });
}

// ====== 7. محاولة تشغيل الصوت المكتوم (SAME) ======
function attemptPlayMutedMusic() {
    const musicElement = document.getElementById('bgMusic');
    if (musicElement) {
        musicElement.play().catch(error => {
            console.log('Autoplay was prevented, even when muted.');
        });
    }
}

// ====== 8. التنفيذ عند تحميل الصفحة ======
window.onload = function() {
    changeLanguage('en'); 
    scrollRevealEffect(); 
    attemptPlayMutedMusic(); 
};

// 9. ربط وظائف التمرير
window.addEventListener('scroll', scrollRevealEffect);
window.addEventListener('scroll', updateProgressBar);