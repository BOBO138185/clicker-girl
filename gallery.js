// Gallery Window JavaScript
const SAVE_KEY = 'clickerGirlSave';

// Character levels data (same as main game)
const characterLevels = [
    { level: 1, clicks: 0, image: 'images/girl_lv1.jpg', title: 'レベル 1', description: '最初のステップ。クリックを始めよう！' },
    { level: 2, clicks: 100, image: 'images/girl_lv2.jpg', title: 'レベル 2', description: '100クリック達成！調子がいいね。' },
    { level: 3, clicks: 1000, image: 'images/girl_lv3.jpg', title: 'レベル 3', description: '1000クリック！本格的に始まった。' },
    { level: 4, clicks: 10000, image: 'images/girl_lv4.jpg', title: 'レベル 4', description: '10000クリック！すごい集中力だ。' },
    { level: 5, clicks: 100000, image: 'images/girl_lv5.jpg', title: 'レベル 5', description: '100000クリック！もうプロレベル。' },
    { level: 6, clicks: 500000, image: 'images/girl_lv6.jpg', title: 'レベル 6', description: '500000クリック！驚異的な速さ。' },
    { level: 7, clicks: 2500000, image: 'images/girl_lv7.jpg', title: 'レベル 7', description: '2500000クリック！神業の域に達した。' },
    { level: 8, clicks: 10000000, image: 'images/girl_lv8.jpg', title: 'レベル 8', description: '10000000クリック！伝説のクリッカー。' },
    { level: 9, clicks: 50000000, image: 'images/girl_lv9.jpg', title: 'レベル 9', description: '50000000クリック！神の領域に到達。' },
    { level: 10, clicks: 100000000, image: 'images/girl_lv10.jpg', title: 'レベル 10', description: '100000000クリック！完璧なクリッカー。' },
];

// Game state
let gameState = {
    level: 1,
    clicks: 0
};

// DOM elements
const galleryGrid = document.getElementById('gallery-grid');
const unlockedCount = document.getElementById('unlocked-count');
const totalCount = document.getElementById('total-count');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
const imageTitle = document.getElementById('image-title');
const imageDescription = document.getElementById('image-description');
const closeBtn = document.querySelector('.close');

// Initialize gallery
function initializeGallery() {
    loadGameState();
    renderGallery();
    updateStats();
    setupEventListeners();
}

// Load game state from localStorage
function loadGameState() {
    const savedData = localStorage.getItem(SAVE_KEY);
    console.log('Loading game state from localStorage:', savedData);
    
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            console.log('Parsed data:', parsedData);
            
            if (parsedData.state) {
                gameState = parsedData.state;
                console.log('Loaded game state:', gameState);
            } else {
                console.log('No state found in saved data');
            }
        } catch (e) {
            console.error('Error loading game state:', e);
        }
    } else {
        console.log('No saved data found in localStorage');
    }
}

// Render gallery grid
function renderGallery() {
    console.log('Rendering gallery with gameState:', gameState);
    galleryGrid.innerHTML = '';
    
    characterLevels.forEach(levelInfo => {
        const isUnlocked = levelInfo.level <= gameState.level;
        console.log(`Level ${levelInfo.level}: unlocked=${isUnlocked}, gameState.level=${gameState.level}, required=${levelInfo.clicks}`);
        
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item ${isUnlocked ? 'unlocked' : 'locked'}`;
        
        const status = document.createElement('div');
        status.className = `gallery-status ${isUnlocked ? 'unlocked' : 'locked'}`;
        status.textContent = isUnlocked ? 'アンロック済み' : 'ロック中';
        
        const image = document.createElement('img');
        image.className = 'gallery-image';
        image.src = levelInfo.image;
        image.alt = levelInfo.title;
        
        const title = document.createElement('div');
        title.className = 'gallery-title';
        title.textContent = levelInfo.title;
        
        const level = document.createElement('div');
        level.className = 'gallery-level';
        level.textContent = `${levelInfo.clicks.toLocaleString()} クリック`;
        
        galleryItem.appendChild(status);
        galleryItem.appendChild(image);
        galleryItem.appendChild(title);
        galleryItem.appendChild(level);
        
        if (isUnlocked) {
            galleryItem.addEventListener('click', () => openModal(levelInfo));
        }
        
        galleryGrid.appendChild(galleryItem);
    });
}

// Update statistics
function updateStats() {
    const unlocked = characterLevels.filter(level => level.level <= gameState.level).length;
    unlockedCount.textContent = unlocked;
    totalCount.textContent = characterLevels.length;
}

// Open modal with large image
function openModal(levelInfo) {
    modalImage.src = levelInfo.image;
    imageTitle.textContent = levelInfo.title;
    imageDescription.textContent = levelInfo.description;
    modal.classList.remove('hidden');
    
    // Add click to toggle fullscreen
    modalImage.onclick = function(e) {
        e.stopPropagation();
        toggleFullscreen();
    };
}

// Simple fullscreen toggle
function toggleFullscreen() {
    console.log('Fullscreen button clicked!');
    
    const modalContent = document.querySelector('.modal-content');
    console.log('Modal content found:', modalContent);
    
    if (modalContent) {
        if (modalContent.classList.contains('fullscreen-mode')) {
            // Exit fullscreen
            modalContent.classList.remove('fullscreen-mode');
            console.log('Exited fullscreen');
        } else {
            // Enter fullscreen
            modalContent.classList.add('fullscreen-mode');
            console.log('Entered fullscreen');
        }
    } else {
        console.error('Modal content not found!');
    }
}

// Handle fullscreen change events
function handleFullscreenChange() {
    const isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement || 
                           document.mozFullScreenElement || document.msFullscreenElement);
    console.log('Fullscreen changed:', isFullscreen);
}

// Close modal
function closeModal() {
    modal.classList.add('hidden');
    // Reset fullscreen state when closing modal
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.classList.remove('fullscreen-mode');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Close modal events
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Fullscreen button
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    console.log('Fullscreen button found:', fullscreenBtn);
    
    if (fullscreenBtn) {
        fullscreenBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Fullscreen button clicked via onclick');
            toggleFullscreen();
            return false;
        };
    } else {
        console.error('Fullscreen button not found!');
    }
    
    // Keyboard events
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modalContent = document.querySelector('.modal-content');
            if (modalContent && modalContent.classList.contains('fullscreen-mode')) {
                modalContent.classList.remove('fullscreen-mode');
            } else if (!modal.classList.contains('hidden')) {
                closeModal();
            }
        }
        if (e.key === 'f' || e.key === 'F') {
            if (!modal.classList.contains('hidden')) {
                toggleFullscreen();
            }
        }
    });
    
    // Listen for fullscreen changes
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);
    
    // Listen for game state updates from main window
    window.addEventListener('storage', (e) => {
        if (e.key === SAVE_KEY) {
            loadGameState();
            renderGallery();
            updateStats();
        }
    });
    
    // Poll for game state updates (fallback for same-window updates)
    setInterval(() => {
        const currentState = localStorage.getItem(SAVE_KEY);
        if (currentState) {
            try {
                const parsedData = JSON.parse(currentState);
                if (parsedData.state && (parsedData.state.level !== gameState.level || parsedData.state.clicks !== gameState.clicks)) {
                    console.log('Game state changed, updating gallery...', parsedData.state);
                    gameState = parsedData.state;
                    renderGallery();
                    updateStats();
                }
            } catch (e) {
                console.error('Error parsing game state:', e);
            }
        }
    }, 200); // Check even more frequently
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeGallery);
