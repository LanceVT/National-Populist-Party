// =========================================
// NATIONAL POPULIST PARTY - INTERACTIVE JS
// =========================================

// 1. SMOOTH SCROLLING
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// 2. HERO SIGNUP FORM & LIVE MEMBER COUNTER
const heroForm = document.getElementById('heroForm');
const heroFormMsg = document.getElementById('heroFormMsg');
const memberCountEl = document.getElementById('memberCount');
let memberCount = 148920;

if (heroForm) {
    heroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        memberCount++;
        memberCountEl.textContent = memberCount.toLocaleString();
        heroFormMsg.textContent = "WELCOME TO THE MOVEMENT! Your registration under Alexander Volkov is confirmed.";
        heroForm.reset();
    });
}

// 3. LIVE DIGITAL MEMBER ID CARD GENERATOR + PNG DOWNLOAD
const cardNameInput = document.getElementById('cardNameInput');
const cardRegionInput = document.getElementById('cardRegionInput');
const cardRankInput = document.getElementById('cardRankInput');

const displayCardName = document.getElementById('displayCardName');
const displayCardRegion = document.getElementById('displayCardRegion');
const displayCardRank = document.getElementById('displayCardRank');
const displayCardId = document.getElementById('displayCardId');

if (cardNameInput) {
    cardNameInput.addEventListener('input', () => {
        displayCardName.textContent = cardNameInput.value.trim().toUpperCase() || 'CITIZEN PATRIOT';
    });
}
if (cardRegionInput) {
    cardRegionInput.addEventListener('input', () => {
        displayCardRegion.textContent = cardRegionInput.value.trim().toUpperCase() || 'NATIONAL HQ';
    });
}
if (cardRankInput) {
    cardRankInput.addEventListener('change', () => {
        displayCardRank.textContent = cardRankInput.value;
    });
}

function generateNewId() {
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    displayCardId.textContent = `ID #NPP-${randomNum}`;
    memberCount++;
    memberCountEl.textContent = memberCount.toLocaleString();
}

function downloadMemberCardPNG() {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');

    // Black Background & Yellow Border
    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#FFD000';
    ctx.lineWidth = 12;
    ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

    // Header
    ctx.fillStyle = '#FFD000';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 48, 82);
    ctx.fillStyle = '#AAAAAA';
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillText('OFFICIAL CITIZEN CREDENTIAL', 48, 112);

    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48, 135);
    ctx.lineTo(752, 135);
    ctx.stroke();

    // Member Name
    ctx.fillStyle = '#999999';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('MEMBER NAME', 48, 175);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px Arial, sans-serif';
    ctx.fillText(displayCardName.textContent, 48, 222);

    // Chapter & Rank
    ctx.fillStyle = '#999999';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('CHAPTER', 48, 280);
    ctx.fillText('STATUS / RANK', 420, 280);

    ctx.fillStyle = '#FFD000';
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.fillText(displayCardRegion.textContent, 48, 315);
    ctx.fillText(displayCardRank.textContent, 420, 315);

    // Footer
    ctx.strokeStyle = '#333333';
    ctx.beginPath();
    ctx.moveTo(48, 360);
    ctx.lineTo(752, 360);
    ctx.stroke();

    ctx.fillStyle = '#CCCCCC';
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillText('AUTHORIZED BY: ALEXANDER VOLKOV', 48, 405);
    ctx.fillStyle = '#FFD000';
    ctx.fillText(displayCardId.textContent, 560, 405);

    const link = document.createElement('a');
    link.download = `NPP-Member-ID-${displayCardName.textContent.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// 4. POPULIST ALIGNMENT QUIZ & RANK UNLOCK
function calculateQuiz() {
    const q1 = parseInt(document.getElementById('q1').value, 10);
    const q2 = parseInt(document.getElementById('q2').value, 10);
    const q3 = parseInt(document.getElementById('q3').value, 10);
    const score = q1 + q2 + q3;

    let unlockedRank = 'VANGUARD MEMBER';
    if (score >= 85) {
        unlockedRank = 'VOLKOV VANGUARD ELITE';
    } else if (score >= 50) {
        unlockedRank = 'CHAPTER ORGANIZER';
    }

    document.getElementById('quizBox').style.display = 'none';
    document.getElementById('quizResultBox').style.display = 'block';
    document.getElementById('quizScoreText').textContent = `${score}% POPULIST ALIGNMENT`;
    document.getElementById('quizRankMsg').textContent = `Rank Unlocked: ${unlockedRank} (Automatically applied to your ID Card!)`;

    // Apply unlocked rank directly to ID Card
    cardRankInput.value = unlockedRank;
    displayCardRank.textContent = unlockedRank;
}

function resetQuiz() {
    document.getElementById('quizBox').style.display = 'block';
    document.getElementById('quizResultBox').style.display = 'none';
}

// 5. CUSTOM RALLY POSTER GENERATOR + PNG DOWNLOAD
const posterCityInput = document.getElementById('posterCityInput');
const posterSloganInput = document.getElementById('posterSloganInput');
const displayPosterCity = document.getElementById('displayPosterCity');
const displayPosterSlogan = document.getElementById('displayPosterSlogan');

if (posterCityInput) {
    posterCityInput.addEventListener('input', () => {
        displayPosterCity.textContent = posterCityInput.value.trim().toUpperCase() || 'NATIONAL CHAPTER';
    });
}
if (posterSloganInput) {
    posterSloganInput.addEventListener('change', () => {
        displayPosterSlogan.textContent = posterSloganInput.value;
    });
}

function downloadPosterPNG() {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    // Black Poster Base & Yellow Frame
    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#FFD000';
    ctx.lineWidth = 24;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    ctx.textAlign = 'center';

    // Top Party Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 400, 140);

    // Main Slogan
    ctx.fillStyle = '#FFD000';
    ctx.font = 'bold 64px Arial, sans-serif';
    const words = displayPosterSlogan.textContent.split(' ');
    if (words.length > 2) {
        ctx.fillText(words.slice(0, 2).join(' '), 400, 340);
        ctx.fillText(words.slice(2).join(' '), 400, 420);
    } else {
        ctx.fillText(displayPosterSlogan.textContent, 400, 380);
    }

    // Yellow Banner Stripe
    ctx.fillStyle = '#FFD000';
    ctx.fillRect(80, 520, 640, 90);
    ctx.fillStyle = '#0B0B0D';
    ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText('STAND WITH ALEXANDER VOLKOV', 400, 578);

    // Chapter City
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px Arial, sans-serif';
    ctx.fillText(displayPosterCity.textContent, 400, 740);

    ctx.fillStyle = '#AAAAAA';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText('OFFICIAL GRASSROOTS RALLY DIVISION', 400, 880);

    const link = document.createElement('a');
    link.download = `Volkov-Rally-Poster-${displayPosterCity.textContent.replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// 6. LIVE PLATFORM PRIORITY POLL
let pollVotes =;
let hasVoted = false;

function castVote(index) {
    if (hasVoted) {
        document.getElementById('pollFeedback').textContent = "You have already cast your official citizen vote!";
        return;
    }
    pollVotes[index] += 15;
    hasVoted = true;

    const total = pollVotes.reduce((a, b) => a + b, 0);
    const buttons = document.querySelectorAll('.poll-btn');

    pollVotes.forEach((count, i) => {
        const pct = Math.round((count / total) * 100);
        document.getElementById(`poll-pct-${i}`).textContent = `${pct}%`;
        if (i === index) buttons[i].classList.add('voted');
    });

    document.getElementById('pollFeedback').textContent = "VOTE RECORDED! Thank you for shaping Day One priorities.";
}

// 7. OFFICIAL CAMPAIGN STORE & SLIDE-OUT CART
let cart = [];

function toggleCart() {
    document.getElementById('cartDrawer').classList.toggle('open');
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    document.getElementById('cartDrawer').classList.add('open');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsEl = document.getElementById('cartItems');
    const cartCountEl = document.getElementById('cartCount');
    const cartTotalTopEl = document.getElementById('cartTotalTop');
    const cartTotalEl = document.getElementById('cartTotal');

    let totalQty = 0;
    let totalCost = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your campaign cart is currently empty.</p>';
    } else {
        cartItemsEl.innerHTML = cart.map((item, idx) => {
            totalQty += item.qty;
            totalCost += item.price * item.qty;
            return `
                <div class="cart-item-row">
                    <div>
                        <strong>${item.name}</strong><br>
                        <small>$${item.price.toFixed(2)} x ${item.qty}</small>
    const buttons = document.querySelectorAll('.poll-btn');

    pollVotes.forEach((count, i) => {
        const pct = Math.round((count / total) * 100);
        document.getElementById(`poll-pct-${i}`).textContent = `${pct}%`;
        if (i === index) buttons[i].classList.add('voted');
    });

    document.getElementById('pollFeedback').textContent = "VOTE RECORDED! Thank you for shaping Day One priorities.";
}

// 7. OFFICIAL CAMPAIGN STORE & SLIDE-OUT CART
let cart = [];

function toggleCart() {
    document.getElementById('cartDrawer').classList.toggle('open');
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
    document.getElementById('cartDrawer').classList.add('open');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsEl = document.getElementById('cartItems');
    const cartCountEl = document.getElementById('cartCount');
    const cartTotalTopEl = document.getElementById('cartTotalTop');
    const cartTotalEl = document.getElementById('cartTotal');

    let totalQty = 0;
    let totalCost = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your campaign cart is currently empty.</p>';
    } else {
        cartItemsEl.innerHTML = cart.map((item, idx) => {
            totalQty += item.qty;
            totalCost += item.price * item.qty;
            return `
                <div class="cart-item-row">
                    <div>
                        <strong>${item.name}</strong><br>
                        <small>$${item.price.toFixed(2)} x ${item.qty}</small>
                    </div>
                    <button class="btn-black" style="padding:4px 10px;" onclick="removeFromCart(${idx})">X</button>
                </div>
            `;
        }).join('');
    }

    cartCountEl.textContent = totalQty;
    cartTotalTopEl.textContent = totalCost;
    cartTotalEl.textContent = totalCost.toFixed(2);
}

function checkoutCart() {
    if (cart.length === 0) {
        alert("Your campaign cart is empty!");
        return;
    }
    alert("Thank you for supporting the National Populist Party! Your order summary has been prepared.");
    cart = [];
    updateCartUI();
    toggleCart();
}

// 8. GRASSROOTS DONATION MODAL
let currentDonation = 35;

function openDonateModal() {
    document.getElementById('donateModal').classList.add('open');
}

function closeDonateModal() {
    document.getElementById('donateModal').classList.remove('open');
}

function selectAmount(amount) {
    currentDonation = amount;
    document.getElementById('selectedDonation').textContent = amount;
    document.querySelectorAll('.amt-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent === `$${amount}`) btn.classList.add('active');
    });
}

function submitDonation() {
    alert(`Thank you for your $${currentDonation} grassroots contribution to Alexander Volkov and the National Populist Party!`);
    closeDonateModal();
}
