// DOM Elements
const characterImage = document.getElementById('character-image');
const clickCount = document.getElementById('click-count');
const clicksPerSecond = document.getElementById('clicks-per-second');
const nextLevelInfo = document.getElementById('next-level-info');
const nextLevelLabel = document.getElementById('next-level-label');
const clickPowerList = document.getElementById('click-power-list');
const autoClickList = document.getElementById('auto-click-list');
const autoClickTimer = document.getElementById('auto-click-timer');
const autoClickTimerLabel = document.getElementById('auto-click-timer-label');
const autoClickTimerValue = document.getElementById('auto-click-timer-value');
const feverTimeIndicator = document.getElementById('fever-time-indicator');

// Game State
let state = {
    clicks: 0,
    cps: 0,
    clicksPerClick: 1,
    feverTimeActive: false,
    feverTimeEnd: 0,
    feverTimeMultiplier: 2,
    level: 1,
    viewingLevel: 1,
};

// Character Levels
const characterLevels = [
    { level: 1, clicks: 0, image: 'images/girl_lv1.jpg' },
    { level: 2, clicks: 100, image: 'images/girl_lv2.jpg' },
    { level: 3, clicks: 500, image: 'images/girl_lv3.jpg' },
    { level: 4, clicks: 1500, image: 'images/girl_lv4.jpg' },
    { level: 5, clicks: 4000, image: 'images/girl_lv5.jpg' },
    { level: 6, clicks: 8000, image: 'images/girl_lv6.jpg' },
    { level: 7, clicks: 15000, image: 'images/girl_lv7.jpg' },
    { level: 8, clicks: 25000, image: 'images/girl_lv8.jpg' },
    { level: 9, clicks: 40000, image: 'images/girl_lv9.jpg' },
    { level: 10, clicks: 60000, image: 'images/girl_lv10.jpg' },
];

// Upgrades
const clickPowerUpgrades = [
    { id: 'click_power_1', name: '+1', cost: 100, value: 1, owned: 0, icon: 'icons/C1.png' },
    { id: 'click_power_5', name: '+5', cost: 300, value: 5, owned: 0, icon: 'icons/C2.png' },
    { id: 'click_power_10', name: '+10', cost: 800, value: 10, owned: 0, icon: 'icons/C3.png' },
    { id: 'click_power_100', name: '+100', cost: 5000, value: 100, owned: 0, icon: 'icons/C4.png' }
];

const autoClickUpgrades = [
    { id: 'auto_click_1', name: '1/s', cost: 200, value: 1, owned: 0, icon: 'icons/A1.png' },
    { id: 'auto_click_5', name: '5/s', cost: 600, value: 5, owned: 0, icon: 'icons/A2.png' },
    { id: 'auto_click_10', name: '10/s', cost: 1500, value: 10, owned: 0, icon: 'icons/A3.png' },
    { id: 'auto_click_50', name: '50/s', cost: 8000, value: 50, owned: 0, icon: 'icons/A4.png' },
    { id: 'auto_click_100', name: '100/s', cost: 25000, value: 100, owned: 0, icon: 'icons/A5.png' }
];

// Event Listeners
characterImage.addEventListener('click', (e) => {
    state.clicks += state.clicksPerClick;
    updateUI();

    // Heart effect
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = '♥';
    const colors = ['#ff69b4', '#ff1493', '#c71585', '#db7093', '#da70d6', '#e60073'];
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.fontSize = `${Math.random() * 28 + 20}px`;
    heart.style.setProperty('--random-x', `${Math.random() * 100 - 50}px`);
    const rect = characterImage.parentElement.getBoundingClientRect();
    heart.style.left = `${e.clientX - rect.left}px`;
    heart.style.top = `${e.clientY - rect.top}px`;
    characterImage.parentElement.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);

    // Check for fever time
    if (Math.random() < 0.005) activateFeverTime();
});

// Functions
function activateFeverTime() {
    if (state.feverTimeActive) return;
    state.feverTimeActive = true;
    state.feverTimeEnd = Date.now() + 10000;
}

window.buyUpgrade = function(id) {
    let upgrade = clickPowerUpgrades.find(u => u.id === id);
    if (upgrade) {
        if (state.clicks >= upgrade.cost) {
            state.clicks -= upgrade.cost;
            upgrade.owned++;
            state.clicksPerClick += upgrade.value;
            upgrade.cost = Math.ceil(upgrade.cost * 1.25);
        }
        return;
    }

    upgrade = autoClickUpgrades.find(u => u.id === id);
    if (upgrade) {
        if (state.clicks >= upgrade.cost) {
            state.clicks -= upgrade.cost;
            upgrade.owned++;
            state.cps += upgrade.value;
            upgrade.cost = Math.ceil(upgrade.cost * 1.25);
        }
    }
};

function renderClickPowerUpgrades() {
    clickPowerList.innerHTML = '';
    clickPowerUpgrades.forEach(upgrade => {
        const li = document.createElement('li');
        const canAfford = state.clicks >= upgrade.cost;
        li.className = `click-power-item upgrade-item ${canAfford ? 'affordable' : 'unaffordable'}`;
        li.style.backgroundImage = `url('${upgrade.icon}')`;

        li.innerHTML = `
            <div class="upgrade-info-overlay">
                <strong class="upgrade-name">${upgrade.name}</strong>
                <span class="upgrade-cost">${upgrade.cost.toLocaleString()} C</span>
            </div>
        `;
        
        li.addEventListener('click', () => {
            if (canAfford) {
                buyUpgrade(upgrade.id);
                updateUI();
            }
        });
        clickPowerList.appendChild(li);
    });
}

function renderAutoClickUpgrades() {
    autoClickList.innerHTML = '';
    autoClickUpgrades.forEach(upgrade => {
        const li = document.createElement('li');
        const canAfford = state.clicks >= upgrade.cost;
        li.className = `auto-click-item upgrade-item ${canAfford ? 'affordable' : 'unaffordable'}`;
        li.style.backgroundImage = `url('${upgrade.icon}')`;

        li.innerHTML = `
            <div class="upgrade-info-overlay">
                <strong class="upgrade-name">${upgrade.name}</strong>
                <span class="upgrade-cost">${upgrade.cost.toLocaleString()} C</span>
            </div>
        `;
        
        li.addEventListener('click', () => {
            if (canAfford) {
                buyUpgrade(upgrade.id);
                updateUI();
            }
        });
        autoClickList.appendChild(li);
    });
}

let gameTicks = 0;

function gameLoop() {
    gameTicks++;
    let currentCps = state.cps;

    if (state.feverTimeActive) {
        if (Date.now() > state.feverTimeEnd) {
            state.feverTimeActive = false;
        } else {
            currentCps *= state.feverTimeMultiplier;
        }
    }

    state.clicks += currentCps / 10;
    checkLevelUp();

    // Update UI every 5 ticks (500ms)
    if (gameTicks % 5 === 0) {
        updateUI();
    } else {
        // Quick update for critical numbers
        clickCount.textContent = Math.floor(state.clicks).toLocaleString();
        const effectiveCps = state.feverTimeActive ? (state.cps * state.feverTimeMultiplier) : state.cps;
        clicksPerSecond.textContent = Math.floor(effectiveCps);
    }
}

// Image Transition & Level Up
let isTransitioning = false;

function transitionImage(newImageSrc, newViewingLevel) {
    if (isTransitioning) return;
    isTransitioning = true;

    characterImage.style.opacity = 0;

    setTimeout(() => {
        if (newViewingLevel) {
            state.viewingLevel = newViewingLevel;
        }
        characterImage.src = newImageSrc;
        renderGallery();

        requestAnimationFrame(() => {
            characterImage.style.opacity = 1;
            setTimeout(() => {
                isTransitioning = false;
            }, 300);
        });
    }, 300);
}

function checkLevelUp() {
    if (isTransitioning) return;
    
    let highestUnlockedLevel = 1;
    for (let i = 0; i < characterLevels.length; i++) {
        if (state.clicks >= characterLevels[i].clicks) {
            highestUnlockedLevel = characterLevels[i].level;
        } else {
            break;
        }
    }
    
    if (highestUnlockedLevel > state.level) {
        const newLevel = characterLevels.find(l => l.level === highestUnlockedLevel);
        if (newLevel) {
            state.level = highestUnlockedLevel;
            state.viewingLevel = highestUnlockedLevel;
            
            showLevelUpMessage();
            transitionImage(newLevel.image, newLevel.level);
            saveGame();
        }
    }
}

function showLevelUpMessage() {
    nextLevelLabel.textContent = `🔥 レベルアップ！`;
    nextLevelInfo.textContent = `Level ${state.level}`;
    
    // Visual effects
    flashScreen();
    setTimeout(() => flashScreen(), 200);
    setTimeout(() => flashScreen(), 400);
    shakeScreen();
    createConfetti();
    createHeartExplosion();
    
    setTimeout(() => {
        const nextLevel = characterLevels.find(l => l.level === state.level + 1);
        if (nextLevel) {
            nextLevelLabel.textContent = `次のLevelまで`;
            nextLevelInfo.textContent = `${Math.ceil(nextLevel.clicks - state.clicks).toLocaleString()}C`;
        } else {
            nextLevelLabel.textContent = '🎉 完全クリア！';
            nextLevelInfo.textContent = `Level ${state.level}`;
        }
    }, 1000);
}

function flashScreen() {
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        z-index: 9999;
        pointer-events: none;
        animation: flashEffect 0.2s ease-out;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes flashEffect {
            0% { opacity: 0; }
            50% { opacity: 1; }
            100% { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(flash);
    
    setTimeout(() => {
        flash.remove();
        style.remove();
    }, 200);
}

function shakeScreen() {
    const gameContainer = document.getElementById('game-container');
    gameContainer.style.animation = 'shake 0.5s ease-in-out';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
    
    setTimeout(() => {
        gameContainer.style.animation = '';
        style.remove();
    }, 500);
}

function createConfetti() {
    const colors = ['#ff6b6b', '#ffa726', '#4facfe', '#00f2fe', '#e91e63', '#9c27b0', '#ffd60a', '#ff9500'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            z-index: 10000;
            pointer-events: none;
            animation: confettiFall ${1 + Math.random() * 2}s linear forwards;
        `;
        
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(${window.innerHeight + 100}px) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
            style.remove();
        }, 3000);
    }
}

function createHeartExplosion() {
    const heartSymbols = ['♥', '💖', '💕', '💗', '💝', '💘', '💞', '💓'];
    
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.style.cssText = `
            position: fixed;
            font-size: ${20 + Math.random() * 30}px;
            color: ${['#ff69b4', '#ff1493', '#c71585', '#db7093', '#da70d6', '#e60073'][Math.floor(Math.random() * 6)]};
            z-index: 10000;
            pointer-events: none;
            animation: heartExplosion ${1.5 + Math.random() * 1}s ease-out forwards;
        `;
        
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = (window.innerWidth / 2 + (Math.random() - 0.5) * 200) + 'px';
        heart.style.top = (window.innerHeight / 2 + (Math.random() - 0.5) * 200) + 'px';
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes heartExplosion {
                0% {
                    transform: scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    transform: scale(1.5) rotate(180deg);
                    opacity: 0.8;
                }
                100% {
                    transform: scale(0.5) rotate(360deg) translateY(-200px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
            style.remove();
        }, 2500);
    }
}

function selectGalleryImage(level) {
    const selected = characterLevels.find(l => l.level === level);
    if (selected && selected.level <= state.level) {
        transitionImage(selected.image, level);
    }
}

function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    characterLevels.forEach(levelInfo => {
        const isUnlocked = levelInfo.level <= state.level;
        
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        const image = document.createElement('img');
        image.className = 'gallery-thumbnail';
        image.src = levelInfo.image;
        image.alt = `Level ${levelInfo.level}`;
        
        galleryItem.appendChild(image);
        
        if (isUnlocked) {
            galleryItem.addEventListener('click', () => selectGalleryImage(levelInfo.level));
        }
        
        galleryGrid.appendChild(galleryItem);
    });
}

function updateUI() {
    clickCount.textContent = Math.floor(state.clicks).toLocaleString();
    const effectiveCps = state.feverTimeActive ? (state.cps * state.feverTimeMultiplier) : state.cps;
    clicksPerSecond.textContent = Math.floor(effectiveCps);

    // Auto Click Timer
    if (state.cps > 0) {
        const nextLevel = characterLevels.find(l => l.level === state.level + 1);
        if (nextLevel) {
            const clicksNeeded = nextLevel.clicks - state.clicks;
            if (clicksNeeded > 0) {
                const timeToNextLevel = effectiveCps > 0 ? clicksNeeded / effectiveCps : Infinity;
                if (timeToNextLevel !== Infinity && timeToNextLevel < 3600) {
                    const minutes = Math.floor(timeToNextLevel / 60);
                    const seconds = Math.floor(timeToNextLevel % 60);
                    let timeText = '';
                    if (minutes > 0) {
                        timeText = `${minutes}分${seconds}秒`;
                    } else {
                        timeText = `${seconds}秒`;
                    }
                    autoClickTimerLabel.textContent = 'あと';
                    autoClickTimerValue.textContent = timeText;
                    autoClickTimer.classList.remove('hidden');
                } else {
                    autoClickTimer.classList.add('hidden');
                }
            } else {
                autoClickTimer.classList.add('hidden');
            }
        } else {
            autoClickTimer.classList.add('hidden');
        }
    } else {
        autoClickTimer.classList.add('hidden');
    }

    // Fever Time UI
    if (state.feverTimeActive) {
        const remaining = Math.max(0, state.feverTimeEnd - Date.now());
        feverTimeIndicator.textContent = `FEVER TIME! (${(remaining / 1000).toFixed(1)}s)`;
        feverTimeIndicator.classList.remove('hidden');
        feverTimeIndicator.classList.add('active');
        document.body.classList.add('fever-active');
    } else {
        feverTimeIndicator.classList.add('hidden');
        feverTimeIndicator.classList.remove('active');
        document.body.classList.remove('fever-active');
    }
    
    // Next Level Info
    const nextLevel = characterLevels.find(l => l.level === state.level + 1);
    if (nextLevel) {
        const clicksNeeded = nextLevel.clicks - state.clicks;
        if (clicksNeeded > 0) {
            nextLevelLabel.textContent = `次のLevelまで`;
            nextLevelInfo.textContent = `${Math.ceil(clicksNeeded).toLocaleString()}C`;
        } else {
            nextLevelLabel.textContent = `次のLevelまで`;
            nextLevelInfo.textContent = `0C`;
        }
    } else {
        nextLevelLabel.textContent = '🎉 完全クリア！';
        nextLevelInfo.textContent = `Level ${state.level}`;
    }

    updateUpgradeButtons();
    saveGame();
}

function updateUpgradeButtons() {
    renderClickPowerUpgrades();
    renderAutoClickUpgrades();
}

// Load & Reset
const loadButton = document.getElementById('load-button');
const resetButton = document.getElementById('reset-button');
const SAVE_KEY = 'clickerGirlSave';

function saveGame() {
    const saveData = { 
        state, 
        clickPowerUpgrades, 
        autoClickUpgrades
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData));
}

function loadGame() {
    const savedData = localStorage.getItem(SAVE_KEY);
    if (savedData) {
        const parsedData = JSON.parse(savedData);
        Object.assign(state, parsedData.state);
        
        if (parsedData.clickPowerUpgrades) {
            parsedData.clickPowerUpgrades.forEach((savedUpgrade, index) => {
                Object.assign(clickPowerUpgrades[index], savedUpgrade);
            });
        }
        
        if (parsedData.autoClickUpgrades) {
            parsedData.autoClickUpgrades.forEach((savedUpgrade, index) => {
                Object.assign(autoClickUpgrades[index], savedUpgrade);
            });
        }
        
        renderClickPowerUpgrades();
        renderAutoClickUpgrades();
        updateUI();
        renderGallery();
        const currentImage = characterLevels.find(l => l.level === state.viewingLevel)?.image;
        if (currentImage) characterImage.src = currentImage;
    }
}

loadButton.addEventListener('click', () => {
    loadGame();
    alert('続きから開始しました！');
});

resetButton.addEventListener('click', () => {
    if (confirm('本当に最初から始めますか？')) {
        resetGame();
        alert('最初から開始しました！');
    }
});

function resetGame() {
    state = {
        clicks: 0,
        cps: 0,
        clicksPerClick: 1,
        feverTimeActive: false,
        feverTimeEnd: 0,
        feverTimeMultiplier: 2,
        level: 1,
        viewingLevel: 1,
    };
    
    clickPowerUpgrades.forEach(upgrade => {
        upgrade.owned = 0;
        upgrade.cost = upgrade.cost / Math.pow(1.25, upgrade.owned);
    });
    
    autoClickUpgrades.forEach(upgrade => {
        upgrade.owned = 0;
        upgrade.cost = upgrade.cost / Math.pow(1.25, upgrade.owned);
    });
    
    renderClickPowerUpgrades();
    renderAutoClickUpgrades();
    updateUI();
    renderGallery();
    saveGame();
    
    const initialImage = characterLevels.find(l => l.level === 1)?.image;
    if (initialImage) characterImage.src = initialImage;
}

// Gallery Window
function openGalleryWindow() {
    const galleryWindow = window.open('gallery.html', 'gallery', 'width=1000,height=700,scrollbars=yes,resizable=yes');
    if (galleryWindow) {
        galleryWindow.focus();
    } else {
        alert('ポップアップブロックが有効になっています。ギャラリーを開くには、ポップアップを許可してください。');
    }
}

// Animation
const animState = {
    isZoomed: false,
    lastDuration: '8s',
    lastOrigin: '50% 50%',
};

function initializeAnimationState() {
    const randomOriginX = (20 + Math.random() * 60).toFixed(2);
    const randomOriginY = (20 + Math.random() * 60).toFixed(2);
    animState.lastOrigin = `${randomOriginX}% ${randomOriginY}%`;
}

function animationLoop() {
    if (!characterImage) {
        setTimeout(animationLoop, 1000);
        return;
    }

    if (!animState.isZoomed) {
        const randomDuration = (2 + Math.random() * 10).toFixed(2);
        const newOriginX = (20 + Math.random() * 60).toFixed(2);
        const newOriginY = (20 + Math.random() * 60).toFixed(2);
        const newOrigin = `${newOriginX}% ${newOriginY}%`;
        const randomScale = (1.4 + Math.random() * 1.4).toFixed(2);

        animState.lastOrigin = newOrigin;
        animState.lastDuration = `${randomDuration}s`;

        characterImage.style.transition = `transform ${randomDuration}s ease-in-out, opacity 0.3s ease-in-out`;
        characterImage.style.transformOrigin = newOrigin;
        characterImage.style.transform = `scale(${randomScale})`;
        
        animState.isZoomed = true;
        setTimeout(animationLoop, randomDuration * 1000);
    } else {
        characterImage.style.transition = `transform ${animState.lastDuration} ease-in-out, opacity 0.3s ease-in-out`;
        characterImage.style.transformOrigin = animState.lastOrigin;
        characterImage.style.transform = 'scale(1)';
        
        animState.isZoomed = false;
        setTimeout(animationLoop, parseFloat(animState.lastDuration) * 1000);
    }
}

// Initialization
function initializeGame() {
    const characterContainer = document.getElementById('character-container');
    const initialImageSrc = characterLevels.find(l => l.level === 1)?.image;

    if (initialImageSrc) {
        const img = new Image();
        img.onload = function() {
            characterContainer.style.aspectRatio = this.naturalWidth + ' / ' + this.naturalHeight;
            characterImage.src = initialImageSrc;
            setTimeout(() => {
                animationLoop();
            }, 500);
        };
        img.src = initialImageSrc;
    }

    renderClickPowerUpgrades();
    renderAutoClickUpgrades();
    updateUI();
    renderGallery();
    initializeAnimationState();
    
    const openGalleryBtn = document.getElementById('open-gallery-btn');
    if (openGalleryBtn) {
        openGalleryBtn.addEventListener('click', openGalleryWindow);
    }
}

// Dark mode
function toggleDarkMode() {
    const body = document.body;
    const toggleButton = document.getElementById('dark-mode-toggle');
    
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        toggleButton.textContent = '☀️';
        toggleButton.style.background = 'linear-gradient(135deg, #ffd60a, #ff9500)';
        toggleButton.style.boxShadow = '0 4px 15px rgba(255, 214, 10, 0.4)';
    } else {
        toggleButton.textContent = '🌙';
        toggleButton.style.background = 'linear-gradient(135deg, #ff6b6b, #ffa726)';
        toggleButton.style.boxShadow = '0 4px 15px rgba(255, 107, 107, 0.4)';
    }
    
    localStorage.setItem('darkMode', body.classList.contains('dark-mode'));
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        const toggleButton = document.getElementById('dark-mode-toggle');
        if (toggleButton) {
            toggleButton.textContent = '☀️';
            toggleButton.style.background = 'linear-gradient(135deg, #ffd60a, #ff9500)';
            toggleButton.style.boxShadow = '0 4px 15px rgba(255, 214, 10, 0.4)';
        }
    }
    
    initializeGame();
    setInterval(gameLoop, 100);
});

// Disable right-click on images
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});