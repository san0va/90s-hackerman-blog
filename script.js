// 90's Hackerman Blog JavaScript
// "In the beginning was the command line..." - Neal Stephenson

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the hackerman experience
    initializeTerminal();
    initializeVisitorCounter();
    initializeMatrixBackground();
    initializeEasterEggs();
    initializeTypingEffects();
    initializeHackerSounds();
});

// Terminal initialization with authentic boot sequence
function initializeTerminal() {
    console.log(`
    ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗ ███╗   ███╗ █████╗ ███╗   ██╗
    ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗████╗ ████║██╔══██╗████╗  ██║
    ███████║███████║██║     █████╔╝ █████╗  ██████╔╝██╔████╔██║███████║██╔██╗ ██║
    ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗██║╚██╔╝██║██╔══██║██║╚██╗██║
    ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║██║ ╚═╝ ██║██║  ██║██║ ╚████║
    ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝
    
    Welcome to the Underground, fellow hacker.
    Type 'help' in the console for available commands.
    `);
    
    // Add terminal window controls functionality
    const controls = document.querySelectorAll('.control');
    controls.forEach(control => {
        control.addEventListener('click', function() {
            if (this.classList.contains('close')) {
                if (confirm('Are you sure you want to exit the matrix?')) {
                    document.body.style.opacity = '0';
                    setTimeout(() => {
                        document.body.innerHTML = '<div style="color: #00ff00; font-family: monospace; text-align: center; margin-top: 50vh; transform: translateY(-50%);">Connection terminated.<br>Goodbye, hackerman.</div>';
                    }, 1000);
                }
            } else if (this.classList.contains('minimize')) {
                document.querySelector('.terminal-content').style.display = 
                    document.querySelector('.terminal-content').style.display === 'none' ? 'block' : 'none';
            } else if (this.classList.contains('maximize')) {
                document.querySelector('.terminal-container').classList.toggle('fullscreen');
            }
        });
    });
}

// Visitor counter with some 90's flair
function initializeVisitorCounter() {
    let visitorCount = localStorage.getItem('hackerman-visitors') || Math.floor(Math.random() * 10000) + 1337;
    visitorCount = parseInt(visitorCount) + Math.floor(Math.random() * 5) + 1;
    localStorage.setItem('hackerman-visitors', visitorCount);
    
    const counterElement = document.getElementById('visitor-count');
    if (counterElement) {
        // Animate the counter
        let currentCount = parseInt(counterElement.textContent);
        const increment = Math.ceil((visitorCount - currentCount) / 50);
        
        const updateCounter = () => {
            if (currentCount < visitorCount) {
                currentCount += increment;
                counterElement.textContent = Math.min(currentCount, visitorCount);
                setTimeout(updateCounter, 50);
            }
        };
        updateCounter();
    }
}

// Matrix-style background effect
function initializeMatrixBackground() {
    const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.className = 'matrix-bg';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    
    const columns = Math.floor(canvas.width / 20);
    const drops = Array(columns).fill(1);
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff00';
        ctx.font = '15px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            ctx.fillText(text, i * 20, drops[i] * 20);
            
            if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 100);
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Easter eggs and console commands
function initializeEasterEggs() {
    // Console commands
    window.help = function() {
        console.log(`
Available commands:
- hack(): Initiate hacking sequence
- matrix(): Toggle matrix background
- uptime(): Show system uptime
- whoami(): Display current user
- ls(): List directory contents
- cat(file): Display file contents
- sudo(): Gain root access (just kidding)
- exit(): Leave the matrix
        `);
    };
    
    window.hack = function() {
        console.log('Initiating hacking sequence...');
        const messages = [
            'Scanning for vulnerabilities...',
            'Buffer overflow detected...',
            'Exploiting kernel module...',
            'Escalating privileges...',
            'Access granted. Welcome, root.',
            'Remember: With great power comes great responsibility.'
        ];
        
        messages.forEach((msg, index) => {
            setTimeout(() => {
                console.log(`[${new Date().toISOString()}] ${msg}`);
                if (index === messages.length - 1) {
                    document.body.style.filter = 'hue-rotate(180deg)';
                    setTimeout(() => {
                        document.body.style.filter = 'none';
                    }, 2000);
                }
            }, index * 1000);
        });
    };
    
    window.matrix = function() {
        const matrixBg = document.querySelector('.matrix-bg');
        if (matrixBg) {
            matrixBg.style.opacity = matrixBg.style.opacity === '0' ? '0.1' : '0';
            console.log('Matrix background toggled.');
        }
    };
    
    window.uptime = function() {
        const bootTime = new Date('1995-01-01');
        const now = new Date();
        const uptime = Math.floor((now - bootTime) / (1000 * 60 * 60 * 24));
        console.log(`System uptime: ${uptime} days`);
    };
    
    window.whoami = function() {
        console.log('root');
    };
    
    window.ls = function() {
        console.log(`
total 42
drwxr-xr-x 2 root root 4096 Aug 12 13:37 posts/
-rwx------ 1 root root 2048 Aug 12 13:37 exploits.txt
drwxr-xr-x 2 root root 4096 Aug 12 13:37 tools/
-rw-r--r-- 1 root root  512 Aug 12 13:37 contact.asc
-rwxr-xr-x 1 root root 1337 Aug 12 13:37 hack.sh
        `);
    };
    
    window.cat = function(file) {
        const files = {
            'hack.sh': '#!/bin/bash\necho "Access granted. Welcome to the underground."',
            'exploits.txt': 'Nice try, script kiddie. Real exploits are earned, not given.',
            'contact.asc': 'PGP key fingerprint: 1337 DEAD BEEF CAFE BABE'
        };
        console.log(files[file] || `cat: ${file}: No such file or directory`);
    };
    
    window.sudo = function() {
        console.log('sudo: you are already root, hackerman.');
    };
    
    window.exit = function() {
        console.log('Goodbye, hackerman. Stay curious, stay ethical.');
        setTimeout(() => {
            window.close();
        }, 1000);
    };
    
    // Konami code easter egg
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            activateKonamiMode();
            konamiCode = [];
        }
    });
    
    function activateKonamiMode() {
        console.log('🎮 KONAMI CODE ACTIVATED! 🎮');
        document.body.style.animation = 'rainbow 2s infinite';
        
        // Add rainbow animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => {
            document.body.style.animation = '';
            style.remove();
        }, 10000);
    }
}

// Typing effects for certain elements
function initializeTypingEffects() {
    const typeElements = document.querySelectorAll('.typing-effect');
    
    typeElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid #00ff00';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, 100);
    });
}

// Authentic 90's hacker sounds (using Web Audio API)
function initializeHackerSounds() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    function playBeep(frequency = 800, duration = 200) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
    }
    
    // Add sound effects to various interactions
    document.addEventListener('click', function(e) {
        if (e.target.matches('a, .nav-link, .control')) {
            playBeep(1200, 100);
        }
    });
    
    // Boot sound sequence
    setTimeout(() => {
        playBeep(440, 200);
        setTimeout(() => playBeep(880, 200), 300);
        setTimeout(() => playBeep(1320, 300), 600);
    }, 1000);
}

// Smooth scrolling for navigation links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add some random glitch effects
setInterval(() => {
    if (Math.random() < 0.1) { // 10% chance every interval
        const glitchElements = document.querySelectorAll('.post-title, .section-title');
        const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];
        
        if (randomElement) {
            randomElement.style.textShadow = '2px 0 #ff0000, -2px 0 #0000ff';
            setTimeout(() => {
                randomElement.style.textShadow = '';
            }, 200);
        }
    }
}, 5000);

// Add current time display
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour12: false,
        timeZone: 'UTC'
    });
    
    // Update any time displays
    const timeElements = document.querySelectorAll('.current-time');
    timeElements.forEach(el => {
        el.textContent = timeString;
    });
}

setInterval(updateTime, 1000);
updateTime();

// Add some CPU/Memory usage simulation
function simulateSystemStats() {
    const cpuUsage = Math.floor(Math.random() * 30) + 10; // 10-40%
    const memUsage = Math.floor(Math.random() * 20) + 60; // 60-80%
    const loadAvg = (Math.random() * 2).toFixed(2);
    
    console.log(`CPU: ${cpuUsage}% | MEM: ${memUsage}% | LOAD: ${loadAvg}`);
}

setInterval(simulateSystemStats, 30000); // Every 30 seconds

// Welcome message
console.log('%c Welcome to the Underground, hackerman! ', 'background: #000; color: #00ff00; font-size: 16px; font-family: monospace;');
console.log('%c Type help() for available commands ', 'background: #000; color: #ffff00; font-size: 12px; font-family: monospace;');