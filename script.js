// 1. Music Logic
const musicSelect = document.getElementById('musicSelect');
const mainAudio = document.getElementById('mainAudio');

musicSelect.addEventListener('change', function() {
    if(this.value) {
        mainAudio.src = this.value;
        mainAudio.play();
    } else {
        mainAudio.pause();
    }
});

// 2. Floating Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    document.getElementById('hearts-bg').appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}
setInterval(createHeart, 600);

// 3. Video Slideshow Logic (Manual Control)
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("vidSlide");
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
        // Pause videos when moving away
        let vid = slides[i].querySelector('video');
        if(vid) vid.pause();
    }
    slides[slideIndex-1].style.display = "block";  
}

// 4. Surprise Message
document.getElementById('surpriseBtn').addEventListener('click', function() {
    document.getElementById('surpriseMsg').classList.toggle('hidden');
    this.style.display = 'none';
});

// 5. Heart Trail
document.addEventListener('mousemove', function(e) {
    if (Math.random() > 0.9) {
        const h = document.createElement('span');
        h.innerHTML = '💖';
        h.style.position = 'absolute';
        h.style.left = e.pageX + 'px';
        h.style.top = e.pageY + 'px';
        h.style.pointerEvents = 'none';
        h.style.transition = '0.8s';
        document.body.appendChild(h);
        setTimeout(() => {
            h.style.opacity = '0';
            h.style.transform = 'translateY(-20px)';
        }, 100);
        setTimeout(() => h.remove(), 1000);
    }
});