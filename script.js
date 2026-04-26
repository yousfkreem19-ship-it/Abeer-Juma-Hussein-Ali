// تحميل PDF بجودة عالية (متوافق مع الموبايل)
function downloadPDF() {
    const element = document.getElementById("cv");

    const opt = {
        margin: 0.5,
        filename: 'CV-Abir-Gomaa.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: {
            scale: 3, // جودة عالية
            useCORS: true,
            scrollY: 0
        },
        jsPDF: {
            unit: 'in',
            format: 'a4',
            orientation: 'portrait'
        }
    };

    html2pdf().set(opt).from(element).save();
}

// تحسين الأداء عند التحميل
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Smooth Scroll (لو ضفت لينكات بعد كده)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// تأثير بسيط عند الظهور (Animation)
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "0.6s ease";
    observer.observe(section);
});

// تحسين الأزرار للموبايل (Touch Effect)
const buttons = document.querySelectorAll("button");

buttons.forEach(btn => {
    btn.addEventListener("touchstart", () => {
        btn.style.transform = "scale(0.95)";
    });

    btn.addEventListener("touchend", () => {
        btn.style.transform = "scale(1)";
    });
});

// منع الزوم المزعج على الموبايل عند الضغط
document.addEventListener("gesturestart", function (e) {
    e.preventDefault();
});

// تحسين الأداء في الأجهزة الضعيفة
if (window.innerWidth < 768) {
    document.querySelectorAll(".section").forEach(sec => {
        sec.style.transition = "0.4s ease";
    });
}