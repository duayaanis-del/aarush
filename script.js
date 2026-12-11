// Track list for each section (make sure these filenames match your MP3 files)
const songs = {
  main: 'main.mp3',
  memories: 'memories.mp3',
  reasons: 'reasons.mp3'
};

let currentTrack = 'main';

// Helper function to switch and play a specific song
function playTrack(trackKey) {
  const music = document.getElementById('bg-music');
  const newSrc = songs[trackKey];

  if (!music || !newSrc) return;

  currentTrack = trackKey;

  // Only reload if switching to a different song
  if (!music.src.endsWith(newSrc)) {
    music.src = newSrc;
    music.currentTime = 0;
  }

  music.volume = 0.5;
  music.play().catch(() => {
    // Browser will wait for the user's first tap/click before starting audio
  });
}

// Try to start main.mp3 on page load, and guarantee it plays on first tap/click anywhere
window.addEventListener('DOMContentLoaded', () => {
  playTrack('main');
});

document.addEventListener('click', () => {
  const music = document.getElementById('bg-music');
  if (music && music.paused) {
    playTrack(currentTrack);
  }
}, { once: true });

// Start main music and move to Screen 2 when clicked
function startExperience() {
  playTrack('main');
  nextScreen(2);
}

// Function to switch between screens
function nextScreen(screenNumber) {
  // Hide all screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  // Play main.mp3 on Screen 1, Screen 2, and Screen 4
  if (screenNumber === 1 || screenNumber === 2 || screenNumber === 4) {
    playTrack('main');
  }

  // Show the target screen
  const targetScreen = document.getElementById(`screen-${screenNumber}`);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }
}

// Function to handle opening different gift/surprise contents
function openGift(type) {
  const contentDiv = document.getElementById('gift-content');

  // Play the specific song for the selected card
  playTrack(type);

  if (type === 'memories') {
    contentDiv.innerHTML = `
      <h3>Our Favorite Memory 📸</h3>
      <p style="text-align: center;">Every single moment I spend with you feels like magic. Your smile literally brightens up my entire world!</p>
      
      <div class="memories-gallery">
        <div class="polaroid-card">
          <img src="pic1.jpg" alt="Memory 1">
          <p>One of my favorite days with you ❤️</p>
        </div>

        <div class="polaroid-card">
          <img src="pic2.jpg" alt="Memory 2">
          <p>Still my favorite smile ✨</p>
        </div>

        <div class="polaroid-card">
          <img src="pic3.jpg" alt="Memory 3">
          <p>Every moment with you is my favorite 💕</p>
        </div>

        <div class="polaroid-card">
          <img src="pic4.jpg" alt="Memory 4">
          <p>The best memories are always with you 🥰</p>
        </div>

        <div class="polaroid-card">
          <img src="pic5.jpg" alt="Memory 5">
          <p>Can't wait to make a million more 💖</p>
        </div>
      </div>
    `;
  } else if (type === 'reasons') {
    contentDiv.innerHTML = `
      <h3>Happiesttt Birthdayyyy Jaanuuu !! 😋❤️</h3>
      <p>You bring so much warmth and sweetness into my life. Every moment with you is precious, I love having you in my life 🥹🫂</p>
      <p>I don’t think I can ever explain exactly how much. The way you came into my life and made things a little better, the way you listened to me when I needed someone 🫠 On your special day, I wish you all the happiness, love that you deserve. May this year bring you countless beautiful moments and wonderful memories 🤍🪬</p>
      <p>Here’s to celebrating you today and always! 🎉</p>
      <p>Mayyy god blessss you alwaysssss myyy babyyyyy 😽💕</p>
      <p>Stay happy forever and ever.</p>
      <p>I hope this year brings you countless reasons to smile 🥳💋</p>
      <p><b>YOU DESERVE THE WORLD, AND I HOPE LIFE GIVES YOU A LITTLE MORE OF IT EVERY SINGLE DAY. 🫂❤️‍🩹</b></p>
      <p>Tu hamesha khush rahe. Like the kind of happiness jo sirf chehre pe nahi, tere dil mein bhi ho. Bhagwan tujhe itni saari khushiyan de ki tu kabhi apni life ke difficult days ko yaad karke sad na ho. Teri saari wishes poori ho, tere saare dreams ek ek karke reality bane, aur tu jis bhi cheez ke liye mehnat kare na, tujhe usse bhi zyada mile. 🫠🧿</p>
      <p>Bhagwan tujhe hamesha buri nazar se bachaye, tere around genuinely achhe log rakhe, aur tere dil ko hamesha sukoon de. Aur agar kabhi life thodi difficult ho jaaye na, toh I hope tujhe itni strength mile ki tu uss phase se nikal sake, but saath hi itne apne log bhi milein ki tujhe har cheez akele handle na karni pade. I hope tera inner child hamesha zinda rahe, tu chhoti chhoti cheezon pe khush hona kabhi na bhule, aur teri smile kabhi kisi wajah se kam na ho 😋🧿🤍</p>
      <p>I hope life treats you as gently and beautifully as your heart deserves. ✨</p>
      <p><b>Happy birthday, Aarush. Tu hamesha hasta reh, khush reh, aur apni bakwaas kabhi band mat kariyo because unfortunately, I’ve grown attached to it. 😭❤️</b></p>
    `;
  }

  // Reset scroll position to the top whenever a new card opens
  contentDiv.scrollTop = 0;

  // Move to Screen 3 to display the content
  nextScreen(3);
}

// Populate background with cute love memes, emojis, and all 5 GIFs
function createBackgroundDecorations() {
  const container = document.getElementById('bg-decorations');
  if (!container) return;

  const items = [
    // Floating Background GIFs (all 5 .webp files)
    { type: 'gif', src: 'giphy.webp', top: '24%', left: '16%', rot: '-7deg', delay: '0.4s' },
    { type: 'gif', src: 'giphy (1).webp', top: '22%', right: '16%', rot: '6deg', delay: '1.0s' },
    { type: 'gif', src: 'giphy (3).webp', bottom: '22%', left: '16%', rot: '-5deg', delay: '1.6s' },
    { type: 'gif', src: 'giphy (4).webp', bottom: '22%', right: '16%', rot: '7deg', delay: '0.8s' },
    { type: 'gif', src: 'giphy (2).webp', top: '5%', left: '47%', rot: '-4deg', delay: '1.3s' },
    { type: 'gif', src: 'giphy (5).webp', top: '5%', left: '47%', rot: '-4deg', delay: '1.3s' },
    { type: 'gif', src: 'giphy (6).webp', top: '5%', left: '47%', rot: '-4deg', delay: '1.3s' },

    // Cute Love Meme Stickers
    { type: 'meme', emoji: '🥺👉👈', text: 'me waiting for u to say yes', top: '10%', left: '7%', rot: '-6deg', delay: '0s' },
    { type: 'meme', emoji: '😻💘', text: 'pov: u stole my whole heart', top: '12%', right: '7%', rot: '5deg', delay: '1.2s' },
    { type: 'meme', emoji: '🐶❤️', text: '100% certified lover boy', bottom: '12%', left: '7%', rot: '6deg', delay: '0.8s' },
    { type: 'meme', emoji: '💌✨', text: 'no refund, u stuck with me now', bottom: '12%', right: '7%', rot: '-5deg', delay: '1.8s' },

    // Floating Love Emojis
    { type: 'emoji', emoji: '💖', top: '6%', left: '28%', rot: '10deg', delay: '0.5s' },
    { type: 'emoji', emoji: '🌹', top: '8%', right: '30%', rot: '-12deg', delay: '1.5s' },
    { type: 'emoji', emoji: '🥰', top: '45%', left: '5%', rot: '-8deg', delay: '2s' },
    { type: 'emoji', emoji: '💘', top: '46%', right: '6%', rot: '12deg', delay: '0.3s' },
    { type: 'emoji', emoji: '🧸', bottom: '34%', left: '9%', rot: '8deg', delay: '1.1s' },
    { type: 'emoji', emoji: '🍫', bottom: '34%', right: '9%', rot: '-10deg', delay: '2.2s' },
    { type: 'emoji', emoji: '💞', bottom: '6%', left: '32%', rot: '5deg', delay: '1.7s' },
    { type: 'emoji', emoji: '✨', bottom: '7%', right: '31%', rot: '-5deg', delay: '0.9s' }
  ];

  items.forEach(item => {
    const el = document.createElement(item.type === 'gif' ? 'img' : 'div');
    el.style.setProperty('--rot', item.rot);
    el.style.animationDelay = item.delay;

    if (item.top) el.style.top = item.top;
    if (item.bottom) el.style.bottom = item.bottom;
    if (item.left) el.style.left = item.left;
    if (item.right) el.style.right = item.right;

    if (item.type === 'gif') {
      el.className = 'bg-gif';
      el.src = item.src;
      el.alt = 'Cute love gif';
    } else if (item.type === 'meme') {
      el.className = 'bg-meme';
      el.innerHTML = `<span>${item.emoji}</span>${item.text}`;
    } else {
      el.className = 'bg-emoji';
      el.textContent = item.emoji;
    }

    container.appendChild(el);
  });
}

// Run when the page loads
createBackgroundDecorations();