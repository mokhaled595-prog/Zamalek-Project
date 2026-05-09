document.addEventListener('DOMContentLoaded', () => {
    
    // 1. منطق صفحة تسجيل الدخول
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            alert(`مرحباً بك يا زملكاوي! تم تسجيل الدخول بـ: ${email}`);
        });
    }

    // 2. منطق صفحة التواصل (التأكد من صحة البيانات)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            alert('تم إرسال رسالتك بنجاح للإدارة الرسمية للنادي.');
        });
    }

    // 3. تأثيرات عامة (مثل تغيير لون الهيدر عند التمرير)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
        } else {
            header.style.boxShadow = "none";
        }
    });

    console.log("Zamalek Club Website - Scripts Loaded!");
});


// داخل document.addEventListener('DOMContentLoaded', ...
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('userName').value;
        alert("شكراً لك يا " + name + "، تم استلام رسالتك وسيتم الرد عليك عبر البريد الإلكتروني.");
        contactForm.reset(); // مسح البيانات بعد الإرسال
    });
}

// أضف هذا الكود في ملف script.js
document.addEventListener('click', function(e) {
    if (e.target.closest('.player-card')) {
        const playerName = e.target.closest('.player-card').querySelector('h4').innerText;
        console.log("عرض تفاصيل اللاعب: " + playerName);
        // هنا يمكنك إضافة نافذة منبثقة (Modal) تظهر إحصائيات اللاعب
    }
});


document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. تأثير القائمة العلوية عند التمرير (Sticky Header) ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = '#ffffff';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            header.style.padding = '10px 5%'; // تصغير حجم الهيدر شوية
        } else {
            header.style.backgroundColor = 'transparent';
            header.style.boxShadow = 'none';
            header.style.padding = '20px 5%';
        }
    });

    // --- 2. عداد البطولات المتحرك (Animated Counter) ---
    // الكود ده بيخلي الأرقام تزيد لوحدها
    const stats = document.querySelectorAll('.stat-item span');
    stats.forEach(stat => {
        const target = 100; // الهدف (مثلاً 100 بطولة)
        let count = 0;
        const updateCount = () => {
            if (count < target) {
                count++;
                stat.innerText = `+${count} بطولة`;
                setTimeout(updateCount, 20); // السرعة
            }
        };
        // شغل العداد لو إحنا في الصفحة الرئيسية
        if(document.querySelector('.stats-bar')) {
            updateCount();
        }
    });

    // --- 3. التأكد من صفحة تسجيل الدخول (Login Logic) ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email === "" || password === "") {
                alert("يا بطل، لازم تدخّل بياناتك كاملة!");
            } else {
                // تأثير بسيط للتأكد من تسجيل الدخول
                alert(`أهلاً بك في مدرسة الفن والهندسة! جارٍ التحويل...`);
                window.location.href = 'index.html'; 
            }
        });
    }

    // --- 4. تأثير الضغط على أزرار الصور (Gallery Effect) ---
    const images = document.querySelectorAll('.photo-card img');
    images.forEach(img => {
        img.addEventListener('click', () => {
            alert("سيتم فتح الصورة بجودة عالية قريباً!");
        });
    });

});