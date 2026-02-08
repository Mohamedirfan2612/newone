// Get DOM elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const successContainer = document.getElementById('successContainer');

// Track how many times "No" has been clicked
let noClickCount = 0;

// Prevent double-tap zoom on buttons
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Function to get random position for the "No" button (mobile optimized)
function getRandomPosition() {
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Calculate safe boundaries with padding
    const padding = 20;
    const maxX = viewportWidth - btnWidth - padding;
    const maxY = viewportHeight - btnHeight - padding;
    
    // Generate random positions (ensure minimum distance from edges)
    const randomX = Math.random() * (maxX - padding * 2) + padding;
    const randomY = Math.random() * (maxY - padding * 2) + padding;
    
    return { x: randomX, y: randomY };
}

// Function to move the "No" button to a random position
function moveNoButton() {
    const pos = getRandomPosition();
    noBtn.style.position = 'fixed';
    noBtn.style.left = pos.x + 'px';
    noBtn.style.top = pos.y + 'px';
    noBtn.style.zIndex = '1000';
    noBtn.style.transition = 'none';
    
    // Add a little shake animation
    noBtn.style.animation = 'shake 0.3s ease-in-out';
    setTimeout(() => {
        noBtn.style.animation = '';
    }, 300);
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Different messages for each No click
const noMessages = [
    { icon: '😢', text: 'Are you sure?', size: '1rem' },
    { icon: '😭', text: 'Please reconsider...', size: '0.95rem' },
    { icon: '🥺', text: 'Give me a chance?', size: '0.95rem' },
    { icon: '💔', text: 'My heart is breaking...', size: '0.9rem' },
    { icon: '😰', text: "Don't do this to me!", size: '0.9rem' },
    { icon: '😞', text: 'Why are you doing this?', size: '0.85rem' },
    { icon: '🙏', text: 'Please say yes!', size: '0.9rem' },
    { icon: '😔', text: "I'm so sad now...", size: '0.9rem' },
    { icon: '💌', text: 'Think about us!', size: '0.9rem' },
    { icon: '🌹', text: 'Just one chance?', size: '0.9rem' },
    { icon: '😿', text: "You're breaking my heart!", size: '0.85rem' },
    { icon: '🎭', text: 'This hurts so much...', size: '0.85rem' },
    { icon: '💐', text: 'Can we talk about this?', size: '0.85rem' },
    { icon: '😩', text: 'Why not give us a try?', size: '0.85rem' },
    { icon: '🥀', text: 'My world is falling apart...', size: '0.8rem' }
];

// "No" button click/touch handler
noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    noClickCount++;
    
    // Add haptic feedback for mobile (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    
    // Move button every time
    moveNoButton();
    
    // Get message based on click count (cycle through messages)
    const messageIndex = Math.min(noClickCount - 1, noMessages.length - 1);
    const message = noMessages[messageIndex];
    
    // Update button content
    setTimeout(() => {
        noBtn.innerHTML = `<span class="btn-icon">${message.icon}</span><span class="btn-text" style="font-size: ${message.size};">${message.text}</span>`;
    }, 100);
});

// Make button move on touch start after first interaction (extra playful)
noBtn.addEventListener('touchstart', function(e) {
    if (noClickCount > 0) {
        e.preventDefault();
        moveNoButton();
        
        // Haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(30);
        }
    }
}, { passive: false });

// "Yes" button click handler
yesBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    // Haptic feedback for success
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
    
    // Add button press effect
    yesBtn.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        // Hide question container
        questionContainer.classList.add('hidden');
        
        // Show success container
        successContainer.classList.remove('hidden');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Add confetti effect
        createConfetti();
        
        // Play celebration animation
        playCelebration();
    }, 200);
});

// Create mobile-optimized confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ff1744', '#ffc1e0', '#ffb3d9', '#ff69b4', '#ff85a2'];
    const confettiCount = 40; // Reduced for mobile performance
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '8px';
            confetti.style.height = '8px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            
            document.body.appendChild(confetti);
            
            // Animate confetti falling
            const duration = Math.random() * 2 + 1.5;
            const drift = (Math.random() - 0.5) * 150;
            const rotation = Math.random() * 360;
            
            confetti.animate([
                { 
                    transform: 'translateY(0) translateX(0) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translateY(${window.innerHeight + 20}px) translateX(${drift}px) rotate(${rotation}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }, i * 40);
    }
}

// Add celebration hearts animation
function playCelebration() {
    const heartEmojis = ['💖', '💗', '💓', '💞', '💝', '❤️', '💕'];
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.position = 'fixed';
            heart.style.fontSize = '2rem';
            heart.style.left = Math.random() * (window.innerWidth - 40) + 'px';
            heart.style.bottom = '-50px';
            heart.style.zIndex = '9998';
            heart.style.pointerEvents = 'none';
            heart.style.opacity = '0';
            
            document.body.appendChild(heart);
            
            const duration = Math.random() * 2 + 2;
            const drift = (Math.random() - 0.5) * 100;
            
            heart.animate([
                { 
                    transform: 'translateY(0) translateX(0) scale(0)',
                    opacity: 0
                },
                { 
                    transform: `translateY(-${window.innerHeight}px) translateX(${drift}px) scale(1)`,
                    opacity: 1,
                    offset: 0.2
                },
                { 
                    transform: `translateY(-${window.innerHeight + 100}px) translateX(${drift}px) scale(0.8)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'ease-out'
            });
            
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        }, i * 150);
    }
}

// Make "Yes" button grow over time (subtle encouragement)
let yesScale = 1;
const growInterval = setInterval(() => {
    if (questionContainer.classList.contains('hidden')) {
        clearInterval(growInterval);
        return;
    }
    
    yesScale += 0.0008;
    if (yesScale > 1.12) yesScale = 1.12;
    yesBtn.style.transform = `scale(${yesScale})`;
}, 100);

// Add sparkle effect to Yes button
function addSparkle() {
    if (questionContainer.classList.contains('hidden')) return;
    
    const sparkle = document.createElement('div');
    sparkle.textContent = '✨';
    sparkle.style.position = 'absolute';
    sparkle.style.fontSize = '1.2rem';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '999';
    
    const btnRect = yesBtn.getBoundingClientRect();
    sparkle.style.left = (btnRect.left + Math.random() * btnRect.width) + 'px';
    sparkle.style.top = (btnRect.top + Math.random() * btnRect.height) + 'px';
    
    document.body.appendChild(sparkle);
    
    sparkle.animate([
        { transform: 'translateY(0) scale(0)', opacity: 0 },
        { transform: 'translateY(-30px) scale(1)', opacity: 1, offset: 0.5 },
        { transform: 'translateY(-50px) scale(0)', opacity: 0 }
    ], {
        duration: 1000,
        easing: 'ease-out'
    });
    
    setTimeout(() => sparkle.remove(), 1000);
}

// Add sparkles around Yes button periodically
setInterval(addSparkle, 2000);

// Prevent scroll during question page
questionContainer.addEventListener('touchmove', function(e) {
    if (!e.target.closest('.btn')) {
        e.preventDefault();
    }
}, { passive: false });

// Lock orientation to portrait on mobile (if supported)
if (screen.orientation && screen.orientation.lock) {
    screen.orientation.lock('portrait').catch(() => {
        // Orientation lock not supported or denied
    });
}
