
// ==================================
// NADIA MEMORIES
// JAVASCRIPT
// ==================================


// 1. MENGAMBIL ELEMEN HTML

const openButton = document.getElementById("openButton");

const memoriesSection = document.getElementById("memories");

const backgroundMusic = document.getElementById("backgroundMusic");


// 2. FUNGSI TOMBOL OPEN MY HEART

openButton.addEventListener("click", function () {

    // Memutar musik
    backgroundMusic.play()
        .then(function () {
            console.log("Music is playing ❤️");
        })
        .catch(function (error) {
            console.log("Musik belum dapat diputar:", error);
        });

    // Mengubah tulisan tombol
    openButton.textContent = "Our Story Begins ❤️";

    // Mengarahkan halaman ke bagian kenangan
    memoriesSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// 3. PESAN KETIKA WEBSITE DIBUKA

console.log("Welcome to Nadia Memories ❤️");
console.log("A website made with love.");

// ==================================
// PHOTO GALLERY INTERACTION
// ==================================

// Mengambil elemen lightbox

const photoCards = document.querySelectorAll(".photo-card");

const photoLightbox = document.getElementById("photoLightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const closeLightbox = document.getElementById("closeLightbox");


// Membuka foto ketika diklik

photoCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const image = card.querySelector("img");

        const caption = card.dataset.caption;

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

        lightboxCaption.textContent = caption;

        photoLightbox.classList.add("active");

    });

});


// Menutup lightbox

closeLightbox.addEventListener("click", function () {

    photoLightbox.classList.remove("active");

    lightboxImage.src = "";

});


// Menutup ketika area gelap diklik

photoLightbox.addEventListener("click", function (event) {

    if (event.target === photoLightbox) {

        photoLightbox.classList.remove("active");

        lightboxImage.src = "";

    }

});


// Menutup menggunakan tombol ESC

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        photoLightbox.classList.remove("active");

        lightboxImage.src = "";

    }

});

// ==================================
// VIDEO MEMORIES INTERACTION
// ==================================

const memoryVideos = document.querySelectorAll(
    ".video-card video"
);

memoryVideos.forEach(function (video) {

    video.addEventListener("play", function () {

        // Menghentikan video lainnya
        memoryVideos.forEach(function (otherVideo) {

            if (otherVideo !== video) {

                otherVideo.pause();

            }

        });

        console.log("A memory is playing ❤️");

    });

});

// ==================================
// NADIA LOVE LETTER
// ==================================

const openLetterButton = document.getElementById("openLetterButton");

const letterContent = document.getElementById("letterContent");

const typedLetter = document.getElementById("typedLetter");


// Isi surat khusus untuk Nadia

const letterText = `Sayangku, Nadia.

Aku ingin mengucapkan terima kasih.

Terima kasih karena sudah hadir dalam hidupku.
Terima kasih untuk setiap waktu yang kamu luangkan,
setiap cerita yang kamu bagikan,
setiap tawa, senyuman, dan hal-hal kecil
yang mungkin terlihat sederhana,
tetapi sangat berarti bagiku.

Aku mungkin tidak selalu sempurna.
Aku mungkin tidak selalu tahu cara terbaik
untuk mengungkapkan perasaanku.

Namun, aku ingin kamu tahu bahwa
kehadiranmu adalah sesuatu yang aku syukuri.

Untukmu, Sayang, Princess, Cinta,
dan perempuan manis yang selalu punya
tempat istimewa di hatiku.

Aku berharap kita bisa terus menciptakan
lebih banyak kenangan indah bersama.

Terima kasih sudah hadir dalam hidupku, Nadia.

I love you. ❤️`;


// Efek mengetik

let typingTimer;

function typeLetter(text, index = 0) {

    if (index < text.length) {

        typedLetter.textContent += text.charAt(index);

        typingTimer = setTimeout(function () {
            typeLetter(text, index + 1);
        }, 35);

    }

}


// Tombol membuka surat

openLetterButton.addEventListener("click", function () {

    letterContent.classList.add("active");

    openLetterButton.textContent = "My Heart Is Yours ❤️";

    openLetterButton.disabled = true;

    typeLetter(letterText);

    setTimeout(function () {

        letterContent.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 300);

});

// ======================================
// NADIA MEMORIES
// RELATIONSHIP TIME COUNTER
// ======================================

// Tanggal pertama kali bertemu Nadia
// Bulan JavaScript dimulai dari 0.
// Angka 8 berarti September.

const firstMeetingDate = new Date(
    2026, 8, 6, 0, 0, 0
);


// Mengambil elemen HTML

const daysElement = document.getElementById("days");

const hoursElement = document.getElementById("hours");

const minutesElement = document.getElementById("minutes");

const secondsElement = document.getElementById("seconds");


// Fungsi menghitung waktu

function updateRelationshipCounter() {

    const now = new Date();

    const difference = now - firstMeetingDate;


    // Jika tanggal belum tercapai

    if (difference < 0) {

        daysElement.textContent = "0";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        return;

    }


    // Menghitung hari, jam, menit, detik

    const totalSeconds = Math.floor(
        difference / 1000
    );

    const days = Math.floor(
        totalSeconds / 86400
    );

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;


    // Menampilkan hasil

    daysElement.textContent = days;

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");

}


// Jalankan langsung ketika website dibuka

if (
    daysElement &&
    hoursElement &&
    minutesElement &&
    secondsElement
) {

    updateRelationshipCounter();

    // Perbarui setiap satu detik

    setInterval(updateRelationshipCounter, 1000);

} else {

    console.warn(
        "Relationship counter HTML elements not found."
    );

}


// ======================================
// A THOUSAND REASONS - NADIA
// ======================================

const nadiaReasons = [
    {
        title: "Matamu yang Indah",
        description: "Mata yang membuatku hanyut sejak pertama kali kita bertemu di Kali Klaogin."
    },
    {
        title: "Karena Kamu Princess-ku",
        description: "Panggilan sederhana untuk seseorang yang memiliki tempat begitu istimewa di hatiku."
    },
    {
        title: "Segala Hal Tentang Dirimu",
        description: "Aku bahkan tidak tahu harus memilih yang mana, karena semuanya tentangmu terasa istimewa."
    },
    {
        title: "Kehadiranmu",
        description: "Bersamamu, hal-hal sederhana pun terasa jauh lebih berarti."
    },
    {
        title: "Hati Indah yang Kamu Miliki",
        description: "Ada sesuatu dalam dirimu yang selalu membuatku ingin menyayangimu lebih dalam."
    },
    {
        title: "Pertemuan Pertama Kita",
        description: "Perjalanan sederhana ke Sorong Selatan berubah menjadi kenangan yang tidak akan kulupakan."
    },
    {
        title: "Caramu Membuatku Bahagia",
        description: "Terkadang sulit dijelaskan dengan kata-kata. Aku hanya tahu bahwa kehadiranmu sangat berarti."
    },
    {
        title: "Setiap Hal Kecil Darimu",
        description: "Senyummu, tawamu, ucapanmu, bahkan kebiasaan kecilmu selalu punya tempat tersendiri di hatiku."
    },
    {
        title: "Karena Kamu Adalah Kamu",
        description: "Aku tidak membutuhkan seseorang yang sempurna. Aku hanya ingin menyayangi dirimu apa adanya."
    },
    {
        title: "Karena Kamu Segalanya Bagiku",
        description: "Jika diberi kesempatan untuk mengulang semuanya, aku tetap bersyukur karena semesta mempertemukan kita."
    }
];

// Mengambil elemen HTML
const nextReasonButton = document.getElementById("nextReasonButton");
const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");
const reasonDescription = document.getElementById("reasonDescription");

// Indeks alasan saat ini
let currentReasonIndex = 0;

// Fungsi menampilkan alasan
function showNadiaReason() {

    const reason = nadiaReasons[currentReasonIndex];

    reasonNumber.textContent =
        "REASON #" + String(currentReasonIndex + 1).padStart(2, "0");

    reasonText.textContent = reason.title;

    reasonDescription.textContent = reason.description;
}

// Tampilkan alasan pertama
showNadiaReason();

// Tombol alasan berikutnya
if (nextReasonButton) {

    nextReasonButton.addEventListener("click", function () {

        currentReasonIndex++;

        // Kembali ke alasan pertama setelah alasan terakhir
        if (currentReasonIndex >= nadiaReasons.length) {
            currentReasonIndex = 0;
        }

        showNadiaReason();

    });

}
