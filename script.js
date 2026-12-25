// Background Music Controller
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const playIcon = document.querySelector('.play-icon');
const pauseIcon = document.querySelector('.pause-icon');
const musicPlayer = document.querySelector('.music-player');

const todayCode = '!@#$%^&*()RIA';

const codeForm = document.getElementById('code-form');
const codeInput = document.getElementById('special-code');
const codeStatus = document.getElementById('code-status');

if (codeForm && codeInput && codeStatus) {
    codeForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const submittedCode = codeInput.value.trim().toUpperCase();
        const isTodayCode = submittedCode === todayCode;

        if (isTodayCode) {
            codeStatus.textContent = 'Code accepted. Your surprise is ready.';
            codeStatus.className = 'code-status success';
            window.location.href = 'surprise.html';
            return;
        }

        codeStatus.textContent = 'That code is not quite right. Try again.';
        codeStatus.className = 'code-status error';
        codeInput.select();
    });
}

if (bgMusic && musicToggle && playIcon && pauseIcon && musicPlayer) {
    // Set volume to 40%
    bgMusic.volume = 0.4;

    // Try to play automatically
    function initAudio() {
        bgMusic.play().then(() => {
            // Autoplay successful
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'inline';
            musicPlayer.classList.remove('paused');
        }).catch(error => {
            // Autoplay blocked - show play button
            console.log('Click anywhere to play music');
            playIcon.style.display = 'inline';
            pauseIcon.style.display = 'none';
            musicPlayer.classList.add('paused');
        });
    }

    // Toggle play/pause when button is clicked
    musicToggle.addEventListener('click', function() {
        if (bgMusic.paused) {
            bgMusic.play();
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'inline';
            musicPlayer.classList.remove('paused');
        } else {
            bgMusic.pause();
            playIcon.style.display = 'inline';
            pauseIcon.style.display = 'none';
            musicPlayer.classList.add('paused');
        }
    });

    // Try to play when user clicks anywhere (if autoplay blocked)
    document.addEventListener('click', function playOnClick() {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'inline';
                musicPlayer.classList.remove('paused');
            }).catch(() => {});
        }
        document.removeEventListener('click', playOnClick);
    }, { once: true });

    // Initialize on page load
    window.addEventListener('load', initAudio);
}


// Christmas snowfall
const snowMotionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (snowMotionAllowed) {
    const snowfall = document.createElement('div');
    snowfall.className = 'snowfall';
    snowfall.setAttribute('aria-hidden', 'true');

    const flakeCount = window.innerWidth < 600 ? 28 : 46;

    for (let index = 0; index < flakeCount; index += 1) {
        const flake = document.createElement('span');
        flake.className = 'snowflake';
        flake.style.setProperty('--snow-left', `${Math.random() * 100}%`);
        flake.style.setProperty('--snow-size', `${0.35 + Math.random() * 0.7}rem`);
        flake.style.setProperty('--snow-opacity', `${0.45 + Math.random() * 0.55}`);
        flake.style.setProperty('--snow-duration', `${7 + Math.random() * 9}s`);
        flake.style.setProperty('--snow-delay', `${Math.random() * -16}s`);
        flake.style.setProperty('--snow-drift', `${-3 + Math.random() * 6}rem`);
        snowfall.appendChild(flake);
    }

    document.body.appendChild(snowfall);
}