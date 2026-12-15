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

// 3. LIVE DIGITAL MEMBER ID CARD GENERATOR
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
    alert(`Credential Generated! Your official ID is #NPP-${randomNum}. Take a screenshot to share!`);
}

// 4. LIVE PLATFORM PRIORITY POLL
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

// 5. OFFICIAL CAMPAIGN STORE & SLIDE-OUT CART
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

// 6. GRASSROOTS DONATION MODAL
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
