document.addEventListener('DOMContentLoaded', () => {
    // Clean up existing HTML and build new envelope UI
    const body = document.body;
    body.innerHTML = `
        <div class="container">
            <header class="hero">
                <h1 class="page-title">My Confession</h1>
            </header>

            <div class="top-card">
                <div class="illustration">
                    <h1 class="title-large">💌</h1>
                </div>
            </div>

            <div class="envelope-wrap">
                <div class="envelope" id="envelope">
                    <div class="envelope-flap"></div>
                    <div class="envelope-body">
                        <div class="envelope-line"></div>
                        <div class="letter-content hidden" id="letterContent">
                            <div class="essay-display">
                                <p>Hi,</p>
                                <p>gagi</p>
                            </div>
                        </div>
                    </div>
                    <div class="envelope-badge">❤</div>
                </div>
            </div>

            <div class="actions">
                <button id="openBtn" class="btn open-btn">OPEN THE LETTER</button>
            </div>
        </div>

        <div class="petal-animation" id="petalContainer"></div>
    `;

    const envelope = document.getElementById('envelope');
    const openBtn = document.getElementById('openBtn');
    const letterContent = document.getElementById('letterContent');
    const petalContainer = document.getElementById('petalContainer');

    let petalInterval = null;
    let isLetterOpen = false;
    let showLetterTimeout = null;

    openBtn.addEventListener('click', () => {
        if (isLetterOpen) {
            closeLetter();
            return;
        }

        openLetter();
    });

    function openLetter() {
        isLetterOpen = true;
        openBtn.textContent = 'CLOSE THE LETTER';
        envelope.classList.add('open');
        document.body.classList.add('letter-open');

        showLetterTimeout = setTimeout(() => {
            letterContent.classList.remove('hidden');
            letterContent.classList.add('show');
            startPetals();
        }, 500);
    }

    function closeLetter() {
        isLetterOpen = false;
        openBtn.textContent = 'OPEN THE LETTER';
        clearTimeout(showLetterTimeout);
        envelope.classList.remove('open');
        document.body.classList.remove('letter-open');
        letterContent.classList.add('hidden');
        letterContent.classList.remove('show');
        stopPetals();
    }

    function startPetals() {
        if (petalInterval) return;
        petalInterval = setInterval(createPetal, 250);
    }

    function stopPetals() {
        if (petalInterval) {
            clearInterval(petalInterval);
            petalInterval = null;
        }
    }

    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';

        const size = 8 + Math.random() * 10;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';

        const startX = Math.random() * 100;
        petal.style.left = startX + '%';
        petal.style.bottom = '-10px';

        const pinkShades = ['#ff6fa8', '#ff86b7', '#ff9ac5', '#ff5f9f'];
        petal.style.background = pinkShades[Math.floor(Math.random() * pinkShades.length)];

        const duration = 4 + Math.random() * 3;
        petal.style.animationDuration = duration + 's';

        petalContainer.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, (duration + 0.5) * 1000);
    }
});
