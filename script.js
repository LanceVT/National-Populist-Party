/* =========================================================
   CUSTOM IBISPAINT ART INJECTOR (ADD YOUR FILENAMES HERE)
   ========================================================= */
const CUSTOM_ART = {
    navbarLogo: '',       // e.g. 'logo.png'
    heroEmblem: '',       // e.g. 'emblem.png'
    volkovPortrait: '',   // e.g. 'volkov.png'
    merchCap: '',         // e.g. 'cap.png'
    merchHoodie: '',      // e.g. 'hoodie.png'
    merchFlag: '',        // e.g. 'flag.png'
    merchStickers: ''     // e.g. 'stickers.png'
};

document.addEventListener('DOMContentLoaded', () => {
    if (CUSTOM_ART.navbarLogo) {
        const navSlot = document.querySelector('.logo-slot');
        if (navSlot) navSlot.innerHTML = `<img src="${CUSTOM_ART.navbarLogo}" alt="NPP Logo" style="height:64px;width:auto;object-fit:contain;">`;
        const miniLogo = document.querySelector('.id-logo-mini');
        if (miniLogo) miniLogo.innerHTML = `<img src="${CUSTOM_ART.navbarLogo}" alt="NPP" style="width:100%;height:100%;object-fit:contain;">`;
    }
    if (CUSTOM_ART.heroEmblem) {
        const heroSlot = document.querySelector('.hero-art-slot');
        if (heroSlot) {
            heroSlot.style.border = 'none';
            heroSlot.style.background = 'transparent';
            heroSlot.innerHTML = `<img src="${CUSTOM_ART.heroEmblem}" alt="Campaign Emblem" style="max-width:100%;max-height:100%;object-fit:contain;">`;
        }
    }
    if (CUSTOM_ART.volkovPortrait) {
        const bioSlot = document.querySelector('.art-placeholder-tall');
        if (bioSlot) {
            bioSlot.style.padding = '0';
            bioSlot.style.border = '3px solid #0C0D10';
            bioSlot.innerHTML = `<img src="${CUSTOM_ART.volkovPortrait}" alt="Alexander Volkov" style="width:100%;height:100%;object-fit:cover;">`;
        }
    }
    const merchKeys = ['merchCap', 'merchHoodie', 'merchFlag', 'merchStickers'];
    const merchSlots = document.querySelectorAll('.product-img-slot');
    merchKeys.forEach((key, i) => {
        if (CUSTOM_ART[key] && merchSlots[i]) {
            merchSlots[i].style.padding = '0';
            merchSlots[i].innerHTML = `<img src="${CUSTOM_ART[key]}" alt="Official Merch" style="width:100%;height:100%;object-fit:cover;">`;
        }
    });
});

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

const heroForm = document.getElementById('heroForm');
const heroFormMsg = document.getElementById('heroFormMsg');
const memberCountEl = document.getElementById('memberCount');
let memberCount = 148920;

if (heroForm) {
    heroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        memberCount++;
        if (memberCountEl) memberCountEl.textContent = memberCount.toLocaleString();
        if (heroFormMsg) heroFormMsg.textContent = "WELCOME TO THE MOVEMENT! Your registration under Alexander Volkov is confirmed.";
        heroForm.reset();
    });
}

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
    if (displayCardId) displayCardId.textContent = `ID #NPP-${randomNum}`;
    memberCount++;
    if (memberCountEl) memberCountEl.textContent = memberCount.toLocaleString();
}

function triggerDownload(canvas, filename) {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const existingModal = document.getElementById('pngPreviewOverlay');
    if (existingModal) existingModal.remove();

    const overlay = document.createElement('div');
    overlay.id = 'pngPreviewOverlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;';
    overlay.innerHTML = `
        <p style="color:#F5C400;font-family:sans-serif;font-weight:bold;margin-bottom:12px;">YOUR OFFICIAL IMAGE IS READY — LONG-PRESS OR RIGHT-CLICK TO SAVE</p>
        <img src="${dataUrl}" style="max-width:90%;max-height:70vh;border:3px solid #F5C400;margin-bottom:16px;" />
        <button onclick="document.getElementById('pngPreviewOverlay').remove()" style="background:#F5C400;color:#000;border:none;padding:12px 28px;font-weight:bold;font-size:16px;cursor:pointer;">CLOSE PREVIEW</button>
    `;
    document.body.appendChild(overlay);
}

function downloadMemberCardPNG() {
    const nameText = displayCardName ? displayCardName.textContent : 'CITIZEN PATRIOT';
    const regionText = displayCardRegion ? displayCardRegion.textContent : 'NATIONAL HQ';
    const rankText = displayCardRank ? displayCardRank.textContent : 'FOUNDING PATRIOT';
    const idText = displayCardId ? displayCardId.textContent : 'ID #NPP-88412';

    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0C0D10';
    ctx.fillRect(0, 0, 800, 460);
    ctx.strokeStyle = '#F5C400';
    ctx.lineWidth = 12;
    ctx.strokeRect(16, 16, 768, 428);

    ctx.fillStyle = '#F5C400';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 48, 82);
    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillText('OFFICIAL CITIZEN CREDENTIAL', 48, 112);

    ctx.strokeStyle = '#2E323B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(48, 135);
    ctx.lineTo(752, 135);
    ctx.stroke();

    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('MEMBER NAME', 48, 175);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 42px Arial, sans-serif';
    ctx.fillText(nameText, 48, 222);

    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText('CHAPTER', 48, 280);
    ctx.fillText('STATUS / RANK', 420, 280);

    ctx.fillStyle = '#F5C400';
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.fillText(regionText, 48, 315);
    ctx.fillText(rankText, 420, 315);

    ctx.strokeStyle = '#2E323B';
    ctx.beginPath();
    ctx.moveTo(48, 360);
    ctx.lineTo(752, 360);
    ctx.stroke();

    ctx.fillStyle = '#D1D5DB';
    ctx.font = 'bold 18px Arial, sans-serif';
    ctx.fillText('AUTHORIZED BY: ALEXANDER VOLKOV', 48, 405);
    ctx.fillStyle = '#F5C400';
    ctx.fillText(idText, 560, 405);

    triggerDownload(canvas, 'NPP-Member-ID.png');
}

function calculateQuiz() {
    const q1 = parseInt(document.getElementById('q1').value, 10);
    const q2 = parseInt(document.getElementById('q2').value, 10);
    const q3 = parseInt(document.getElementById('q3').value, 10);
    const score = q1 + q2 + q3;

    let unlockedRank = 'VANGUARD MEMBER';
    if (score >= 85) unlockedRank = 'VOLKOV VANGUARD ELITE';
    else if (score >= 50) unlockedRank = 'CHAPTER ORGANIZER';

    document.getElementById('quizBox').style.display = 'none';
    document.getElementById('quizResultBox').style.display = 'block';
    document.getElementById('quizScoreText').textContent = `${score}% POPULIST ALIGNMENT`;
    document.getElementById('quizRankMsg').textContent = `Rank Unlocked: ${unlockedRank} (Applied to your ID Card!)`;

    if (cardRankInput) cardRankInput.value = unlockedRank;
    if (displayCardRank) displayCardRank.textContent = unlockedRank;
}

function resetQuiz() {
    document.getElementById('quizBox').style.display = 'block';
    document.getElementById('quizResultBox').style.display = 'none';
}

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
    const sloganText = displayPosterSlogan ? displayPosterSlogan.textContent : 'WORKERS OVER ELITES';
    const cityText = displayPosterCity ? displayPosterCity.textContent : 'NATIONAL CHAPTER';

    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0C0D10';
    ctx.fillRect(0, 0, 800, 1000);
    ctx.strokeStyle = '#F5C400';
    ctx.lineWidth = 24;
    ctx.strokeRect(30, 30, 740, 940);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 400, 140);

    ctx.fillStyle = '#F5C400';
tContent = `${score}% POPULIST ALIGNMENT`;
    document.getElementById('quizRankMsg').textContent = `Rank Unlocked: ${unlockedRank} (Applied to your ID Card!)`;

    if (cardRankInput) cardRankInput.value = unlockedRank;
    if (displayCardRank) displayCardRank.textContent = unlockedRank;
}

function resetQuiz() {
    document.getElementById('quizBox').style.display = 'block';
    document.getElementById('quizResultBox').style.display = 'none';
}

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
    const sloganText = displayPosterSlogan ? displayPosterSlogan.textContent : 'WORKERS OVER ELITES';
    const cityText = displayPosterCity ? displayPosterCity.textContent : 'NATIONAL CHAPTER';

    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0C0D10';
    ctx.fillRect(0, 0, 800, 1000);
    ctx.strokeStyle = '#F5C400';
    ctx.lineWidth = 24;
    ctx.strokeRect(30, 30, 740, 940);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 400, 140);

    ctx.fillStyle = '#F5C400';
    ctx.font = 'bold 64px Arial, sans-serif';
    const words = sloganText.split(' ');
    if (words.length > 2) {
        ctx.fillText(words.slice(0, 2).join(' '), 400, 340);
        ctx.fillText(words.slice(2).join(' '), 400, 420);
    } else {
        ctx.fillText(sloganText, 400, 380);
    }

    ctx.fillStyle = '#F5C400';
    ctx.fillRect(80, 520, 640, 90);
    ctx.fillStyle = '#0C0D10';
    ctx.font = 'bold 36px Arial, sans-serif';
    ctx.fillText('STAND WITH ALEXANDER VOLKOV', 400, 578);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px Arial, sans-serif';
    ctx.fillText(cityText, 400, 740);

    ctx.fillStyle = '#9CA3AF';
    ctx.font = 'bold 22px Arial, sans-serif';
    ctx.fillText('OFFICIAL GRASSROOTS RALLY DIVISION', 400, 880);

    triggerDownload(canvas, 'Volkov-Rally-Poster.png');
}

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
        if (i === index && buttons[i]) buttons[i].classList.add('voted');
    });
    document.getElementById('pollFeedback').textContent = "VOTE RECORDED! Thank you for shaping Day One priorities.";
}

let cart = [];

function toggleCart() {
    document.getElementById('cartDrawer').classList.toggle('open');
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty++;
    else cart.push({ name, price, qty: 1 });
    updateCartUI();
    document.getElementById('cartDrawer').classList.add('open');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsEl = document.getElementById('cartItems');
    let totalQty = 0;
    let totalCost = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your campaign cart is currently empty.</p>';
    } else {
        cartItemsEl.innerHTML = cart.map((item, idx) => {
            totalQty += item.qty;
            totalCost += item.price * item.qty;
            return `<div class="cart-item-row"><div><strong>${item.name}</strong><br><small>$${item.price.toFixed(2)} x ${item.qty}</small></div><button class="btn-black" style="padding:4px 10px;" onclick="removeFromCart(${idx})">X</button></div>`;
        }).join('');
    }
    document.getElementById('cartCount').textContent = totalQty;
    document.getElementById('cartTotalTop').textContent = totalCost;
    document.getElementById('cartTotal').textContent = totalCost.toFixed(2);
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

let currentDonation = 35;
function openDonateModal() { document.getElementById('donateModal').classList.add('open'); }
function closeDonateModal() { document.getElementById('donateModal').classList.remove('open'); }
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

function generateWallpaperPNG() {
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1920;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0C0D10'; ctx.fillRect(0, 0, 1080, 1920);
    ctx.strokeStyle = '#F5C400'; ctx.lineWidth = 28; ctx.strokeRect(45, 45, 990, 1830);
    ctx.textAlign = 'center'; ctx.fillStyle = '#F5C400'; ctx.font = 'bold 46px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 540, 520);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 115px Arial, sans-serif';
    ctx.fillText('WORKERS', 540, 760); ctx.fillText('OVER', 540, 890);
    ctx.fillStyle = '#F5C400'; ctx.fillText('ELITES.', 540, 1020);
    ctx.fillStyle = '#F5C400'; ctx.fillRect(140, 1140, 800, 110);
    ctx.fillStyle = '#0C0D10'; ctx.font = 'bold 46px Arial, sans-serif';
    ctx.fillText('ALEXANDER VOLKOV', 540, 1212);
    triggerDownload(c, 'Volkov-NPP-Wallpaper.png');
}

function generateFlyerPNG() {
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 1600;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 1200, 1600);
    ctx.fillStyle = '#0C0D10'; ctx.fillRect(0, 0, 1200, 320);
    ctx.fillStyle = '#F5C400'; ctx.fillRect(0, 320, 1200, 24);
    ctx.textAlign = 'center'; ctx.fillStyle = '#F5C400'; ctx.font = 'bold 54px Arial, sans-serif';
    ctx.fillText('NATIONAL POPULIST PARTY', 600, 150);
    ctx.fillStyle = '#0C0D10'; ctx.font = 'bold 88px Arial, sans-serif';
    ctx.fillText('RECLAIM OUR NATION.', 600, 540);
    ctx.fillStyle = '#0C0D10'; ctx.fillRect(100, 1160, 1000, 260);
    ctx.fillStyle = '#F5C400'; ctx.font = 'bold 56px Arial, sans-serif';
    ctx.fillText('STAND WITH ALEXANDER VOLKOV', 600, 1300);
    triggerDownload(c, 'NPP-Rally-Flyer.png');
}

function generateStickerSheetPNG() {
    const c = document.createElement('canvas');
    c.width = 1200; c.height = 1200;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#F4F4F6'; ctx.fillRect(0, 0, 1200, 1200);
    const stickers = [
        { x: 60, y: 60, bg: '#0C0D10', fg: '#F5C400', top: 'VOLKOV 2026', sub: 'FOR THE PEOPLE' },
        { x: 630, y: 60, bg: '#F5C400', fg: '#0C0D10', top: 'NATIONAL POPULIST', sub: 'WORKERS FIRST' },
        { x: 60, y: 630, bg: '#F5C400', fg: '#0C0D10', top: 'NATION & FAMILY', sub: 'ALEXANDER VOLKOV' },
        { x: 630, y: 630, bg: '#0C0D10', fg: '#FFFFFF', top: 'ZERO PAC MONEY', sub: '100% GRASSROOTS' }
    ];
    ctx.textAlign = 'center';
    stickers.forEach(s => {
        ctx.fillStyle = s.bg; ctx.fillRect(s.x, s.y, 510, 510);
        ctx.fillStyle = s.fg; ctx.font = 'bold 46px Arial, sans-serif';
        ctx.fillText(s.top, s.x + 255, s.y + 230);
        ctx.font = 'bold 32px Arial, sans-serif';
        ctx.fillText(s.sub, s.x + 255, s.y + 305);
    });
    triggerDownload(c, 'Volkov-Sticker-Sheet.png');
}
