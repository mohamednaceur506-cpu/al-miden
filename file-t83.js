// تحميل صورة شخصية (يستخدم input file للرفع)
function uploadImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profileImg').src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}

// تحديث شريط الأخبار العاجلة (مثال بسيط للتمرير المتحرك)
document.addEventListener('DOMContentLoaded', function() {
    const news = [
        "خبر عاجل: حدث كبير في العالم...",
        "خبر آخر: تطورات سياسية...",
        "خبر ثالث: إنجاز اقتصادي...",
        "خبر رابع: أحداث رياضية..."
    ];
    
    let index = 0;
    const ticker = document.getElementById('newsTicker');
    
    setInterval(function() {
        index = (index + 1) % news.length;
        ticker.textContent = news[index];
    }, 5000); // تغيير كل 5 ثوانٍ
});

// تنقل سلس للأقسام
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});