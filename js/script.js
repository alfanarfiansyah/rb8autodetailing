
/* =========================================
   R8 AUTO DETAILING
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. WHATSAPP CONFIGURATION
========================================= */

// GANTI dengan nomor WhatsApp R8.
// Gunakan format 62 tanpa tanda + atau angka 0 di depan.

const nomorWhatsApp = "628XXXXXXXXXX";

const pesanDefault =
    "Halo R8 Auto Detailing, saya ingin konsultasi mengenai layanan perawatan mobil.";


function linkWhatsApp(pesan = pesanDefault) {

    return `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

}


document.getElementById("waCta").href = linkWhatsApp();

document.getElementById("waFloat").href = linkWhatsApp();


/* =========================================
   2. AUTO YEAR FOOTER
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =========================================
   3. NAVBAR BUBBLE
========================================= */

const header = document.getElementById("siteHeader");

const menuToggle = document.getElementById("menuToggle");

const bubbleNav = document.getElementById("bubbleNav");


// Toggle menu mobile

menuToggle.addEventListener("click", () => {

    const opened = bubbleNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", opened);

    menuToggle.innerHTML = opened
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// Navbar sticky saat scroll

window.addEventListener("scroll", () => {

    header.classList.toggle(
        "scrolled",
        window.scrollY > 100
    );

});


// Tutup menu setelah link diklik

bubbleNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        bubbleNav.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


/* =========================================
   4. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");

const navLinks = bubbleNav.querySelectorAll('a[href^="#"]');


const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );

            });

        }

    });

}, {

    rootMargin: "-35% 0px -55% 0px"

});


sections.forEach(section => {

    observer.observe(section);

});


/* =========================================
   5. GALLERY LIGHTBOX
========================================= */

const galleryItems = [
    ...document.querySelectorAll(".gallery-item")
];

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

let activePhoto = 0;


// Tampilkan foto

function showPhoto(index) {

    activePhoto =
        (index + galleryItems.length) % galleryItems.length;

    lightboxImage.src =
        galleryItems[activePhoto].dataset.full;

    lightboxImage.alt =
        galleryItems[activePhoto].querySelector("img").alt;

}


// Tutup lightbox

function closeLightbox() {

    lightbox.classList.remove("open");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


// Klik gambar galeri

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        showPhoto(index);

        lightbox.classList.add("open");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    });

});


// Tombol close

document.getElementById("lightboxClose")
    .addEventListener("click", closeLightbox);


// Tombol previous

document.getElementById("lightboxPrev")
    .addEventListener("click", () => {

        showPhoto(activePhoto - 1);

    });


// Tombol next

document.getElementById("lightboxNext")
    .addEventListener("click", () => {

        showPhoto(activePhoto + 1);

    });


// Klik area gelap untuk menutup

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


// Keyboard navigation

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowLeft") {

        showPhoto(activePhoto - 1);

    }

    if (event.key === "ArrowRight") {

        showPhoto(activePhoto + 1);

    }

});


/* =========================================
   6. AUTOMATIC TESTIMONIAL
========================================= */


// Data contoh.
// Ganti dengan testimoni asli pelanggan R8.

const testimonials = [

    {

        name: "Pelanggan R8",

        service: "Ceramic Coating",

        initial: "P",

        quote:
            "Pelayanan dan hasil pengerjaan sangat memuaskan. Mobil terlihat lebih segar dan detailnya diperhatikan."

    },

    {

        name: "Pelanggan R8",

        service: "Auto Detailing",

        initial: "P",

        quote:
            "Proses konsultasinya jelas, jadi lebih mudah menentukan perawatan yang sesuai dengan kondisi mobil."

    },

    {

        name: "Pelanggan R8",

        service: "Poles Kaca",

        initial: "P",

        quote:
            "Kaca mobil terasa lebih bersih setelah perawatan. Terima kasih tim R8 sudah membantu."

    }

];


let testimonialIndex = 0;


const testiText =
    document.getElementById("testimonialText");

const testiName =
    document.getElementById("testimonialName");

const testiService =
    document.getElementById("testimonialService");

const testiAvatar =
    document.getElementById("testimonialAvatar");

const testiCount =
    document.getElementById("testiCount");


// Render testimonial

function renderTestimonial() {

    const item = testimonials[testimonialIndex];

    testiText.textContent = item.quote;

    testiName.textContent = item.name;

    testiService.textContent = item.service;

    testiAvatar.textContent = item.initial;

    testiCount.textContent =
        `${String(testimonialIndex + 1).padStart(2, "0")} / ${String(testimonials.length).padStart(2, "0")}`;

}


// Next dan previous

function moveTestimonial(step) {

    testimonialIndex =
        (testimonialIndex + step + testimonials.length) % testimonials.length;

    renderTestimonial();

}


// Tombol previous

document.getElementById("prevTesti")
    .addEventListener("click", () => {

        moveTestimonial(-1);

    });


// Tombol next

document.getElementById("nextTesti")
    .addEventListener("click", () => {

        moveTestimonial(1);

    });


// Auto slide setiap 5,5 detik

let testiTimer = setInterval(() => {

    moveTestimonial(1);

}, 5500);


// Pause saat mouse berada di area testimonial

document.querySelector(".testimonial-stage")
    .addEventListener("mouseenter", () => {

        clearInterval(testiTimer);

    });


// Jalankan kembali saat mouse keluar

document.querySelector(".testimonial-stage")
    .addEventListener("mouseleave", () => {

        clearInterval(testiTimer);

        testiTimer = setInterval(() => {

            moveTestimonial(1);

        }, 5500);

    });


// Render pertama

renderTestimonial();


/* =========================================
   END R8 AUTO DETAILING
========================================= */
