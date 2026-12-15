/* =========================================================
   NPP DIGITAL ARMORY & CUSTOM IBISPAINT ART INJECTOR
   ========================================================= */

// 1. DROP YOUR IBISPAINT FILENAMES HERE WHENEVER YOU UPLOAD THEM TO GITHUB
// Leave as '' (empty quotes) until you upload that PNG to your repo.
var CUSTOM_ART = {
    navbarLogo: 'IMG_7307.jpeg',       // e.g. 'logo.png'
    heroEmblem: '',       // e.g. 'emblem.png'
    volkovPortrait: '',   // e.g. 'volkov.png'
    merchCap: '',         // e.g. 'cap.png'
    merchHoodie: '',      // e.g. 'hoodie.png'
    merchFlag: '',        // e.g. 'flag.png'
    merchStickers: ''     // e.g. 'stickers.png'
};

(function() {
    // AUTOMATICALLY INJECTS YOUR IBISPAINT IMAGES INTO THE PLACEHOLDER SLOTS
    function injectCustomArt() {
        if (CUSTOM_ART.navbarLogo) {
            var navSlot = document.querySelector('.logo-slot');
            if (navSlot) navSlot.innerHTML = '<img src="' + CUSTOM_ART.navbarLogo + '" alt="NPP Logo" style="height:68px;width:auto;object-fit:contain;">';
        }
        if (CUSTOM_ART.heroEmblem) {
            var heroSlot = document.querySelector('.hero-art-slot');
            if (heroSlot) {
                heroSlot.style.border = 'none';
                heroSlot.style.background = 'transparent';
                heroSlot.style.boxShadow = 'none';
                heroSlot.innerHTML = '<img src="' + CUSTOM_ART.heroEmblem + '" alt="Campaign Emblem" style="max-width:100%;max-height:100%;object-fit:contain;">';
            }
        }
        if (CUSTOM_ART.volkovPortrait) {
            var bioSlot = document.querySelector('.art-placeholder-tall');
            if (bioSlot) {
                bioSlot.style.border = '3px solid #0C0D10';
                bioSlot.style.padding = '0';
                bioSlot.innerHTML = '<img src="' + CUSTOM_ART.volkovPortrait + '" alt="Alexander Volkov" style="width:100%;height:100%;object-fit:cover;">';
            }
        }
        var merchKeys = ['merchCap', 'merchHoodie', 'merchFlag', 'merchStickers'];
        var merchSlots = document.querySelectorAll('.product-img-slot');
        for (var i = 0; i < merchKeys.length; i++) {
            var file = CUSTOM_ART[merchKeys[i]];
            if (file && merchSlots[i]) {
                merchSlots[i].style.padding = '0';
                merchSlots[i].innerHTML = '<img src="' + file + '" alt="Official Merch" style="width:100%;height:100%;object-fit:cover;">';
            }
        }
    }

    // UNIVERSAL PNG SAVE & MOBILE VIEWER OVERLAY
    window.showAndSavePNG = function(canvas, filename) {
        if (!canvas) return;
        filename = filename || 'npp-armory.png';
        
        var dataUrl;
        try {
            dataUrl = canvas.toDataURL('image/png');
        } catch (err) {
            console.error('Canvas export blocked (CORS issue):', err);
            return;
        }

        // Trigger desktop download
        var a = document.createElement('a');
        a.href = dataUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // Remove existing overlay if open
        var old = document.getElementById('nppOverlay');
        if (old) old.remove();

        // Build mobile/universal save overlay
        var overlay = document.createElement('div');
        overlay.id = 'nppOverlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;';

        var tip = document.createElement('p');
        tip.style.cssText = 'color:#F5C400;font-family:sans-serif;font-weight:bold;margin-bottom:12px;font-size:15px;';
        tip.textContent = 'IMAGE READY — PRESS & HOLD (OR RIGHT-CLICK) TO SAVE TO DEVICE';

        var img = document.createElement('img');
        img.src = dataUrl;
        img.style.cssText = 'max-width:92%;max-height:70vh;border:3px solid #F5C400;margin-bottom:16px;';

        var btn = document.createElement('button');
        btn.textContent = 'CLOSE';
        btn.style.cssText = 'background:#F5C400;color:#0C0D10;border:none;padding:12px 30px;font-weight:bold;font-size:16px;cursor:pointer;';
        btn.onclick = function() { overlay.remove(); };

        overlay.onclick = function(e) {
            if (e.target === overlay) overlay.remove();
        };

        overlay.appendChild(tip);
        overlay.appendChild(img);
        overlay.appendChild(btn);
        document.body.appendChild(overlay);
    };

    // HELPER: LOADS CUSTOM LOGO ONTO CANVAS IF AVAILABLE, OR DRAWS FALLBACK BADGE
    function drawLogoOrBadge(ctx, imgSrc, x, y, w, h, fallbackText) {
        return new Promise(function(resolve) {
            if (!imgSrc) {
                ctx.fillStyle = '#F5C400';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#0C0D10';
                ctx.font = 'bold 18px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(fallbackText || 'NPP', x + w / 2, y + h / 2);
                resolve();
                return;
            }
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function() {
                ctx.drawImage(img, x, y, w, h);
                resolve();
            };
            img.onerror = function() {
                ctx.fillStyle = '#F5C400';
                ctx.fillRect(x, y, w, h);
                ctx.fillStyle = '#0C0D10';
                ctx.font = 'bold 18px sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(fallbackText || 'NPP', x + w / 2, y + h / 2);
                resolve();
            };
            img.src = imgSrc;
        });
    }

    // GENERATOR 1: OFFICIAL MEMBER ID CARD (1000 x 600 PNG)
    window.generateMemberIDCard = async function(customName, customRegion, customRank) {
        var nameInput = document.getElementById('cardNameInput');
        var regionInput = document.getElementById('cardRegionInput');
        var rankInput = document.getElementById('cardRankInput');

        var name = (customName || (nameInput && nameInput.value) || 'CITIZEN PATRIOT').toUpperCase();
        var region = (customRegion || (regionInput && regionInput.value) || 'NATIONAL HQ').toUpperCase();
        var rank = (customRank || (rankInput && rankInput.value) || 'FOUNDING PATRIOT').toUpperCase();
        var idNum = 'NPP-' + Math.floor(10000 + Math.random() * 89999);

        var canvas = document.createElement('canvas');
        canvas.width = 1000;
        canvas.height = 600;
        var ctx = canvas.getContext('2d');

        // Background & Border
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, 1000, 600);
        ctx.strokeStyle = '#0C0D10';
        ctx.lineWidth = 16;
        ctx.strokeRect(8, 8, 984, 584);

        // Top Black Header
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(16, 16, 968, 130);

        // Yellow Accent Stripe
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(16, 146, 968, 14);

        // Header Text
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 36px sans-serif';
        ctx.fillText('NATIONAL POPULIST PARTY', 160, 78);

        ctx.fillStyle = '#F5C400';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('OFFICIAL CITIZEN CREDENTIAL — VOLKOV COMMITTEE', 160, 114);

        // Draw Logo in Header
        await drawLogoOrBadge(ctx, CUSTOM_ART.navbarLogo, 40, 32, 96, 96, 'NPP');

        // Member Details
        ctx.textAlign = 'left';
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('REGISTERED MEMBER NAME', 50, 225);

        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 48px sans-serif';
        ctx.fillText(name.slice(0, 26), 50, 280);

        // Chapter Column
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('REGIONAL CHAPTER', 50, 360);

        ctx.fillStyle = '#0C0D10';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(region.slice(0, 22), 50, 402);

        // Status Column
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MEMBERSHIP STATUS', 520, 360);

        ctx.fillStyle = '#0C0D10';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(rank, 520, 402);

        // Bottom Authorization Bar
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(16, 480, 968, 104);

        ctx.fillStyle = '#F5C400';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTHORIZED BY: ALEXANDER VOLKOV', 50, 526);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('CREDENTIAL ID: ' + idNum + '   |   VERIFIED', 50, 558);

        // Gold Seal Box on Right
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(820, 498, 130, 68);
        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ACTIVE', 885, 540);

        window.showAndSavePNG(canvas, 'NPP-Member-ID-' + name.replace(/\s+/g, '-') + '.png');
    };

    // GENERATOR 2: CUSTOM RALLY POSTER / YARD SIGN (1080 x 1350 PNG)
    window.generateRallyPoster = async function(headlineText, subText) {
        var headline = (headlineText || 'PUTTING THE NATION FIRST').toUpperCase();
        var sub = (subText || 'STAND WITH ALEXANDER VOLKOV').toUpperCase();

        var canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        var ctx = canvas.getContext('2d');

        // Heavy Black Poster Background
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(0, 0, 1080, 1350);
AL CHAPTER', 50, 360);

        ctx.fillStyle = '#0C0D10';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(region.slice(0, 22), 50, 402);

        // Status Column
        ctx.fillStyle = '#666666';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('MEMBERSHIP STATUS', 520, 360);

        ctx.fillStyle = '#0C0D10';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText(rank, 520, 402);

        // Bottom Authorization Bar
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(16, 480, 968, 104);

        ctx.fillStyle = '#F5C400';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('AUTHORIZED BY: ALEXANDER VOLKOV', 50, 526);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('CREDENTIAL ID: ' + idNum + '   |   VERIFIED', 50, 558);

        // Gold Seal Box on Right
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(820, 498, 130, 68);
        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ACTIVE', 885, 540);

        window.showAndSavePNG(canvas, 'NPP-Member-ID-' + name.replace(/\s+/g, '-') + '.png');
    };

    // GENERATOR 2: CUSTOM RALLY POSTER / YARD SIGN (1080 x 1350 PNG)
    window.generateRallyPoster = async function(headlineText, subText) {
        var headline = (headlineText || 'PUTTING THE NATION FIRST').toUpperCase();
        var sub = (subText || 'STAND WITH ALEXANDER VOLKOV').toUpperCase();

        var canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        var ctx = canvas.getContext('2d');

        // Heavy Black Poster Background
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(0, 0, 1080, 1350);

        // Bold Yellow Frame
        ctx.strokeStyle = '#F5C400';
        ctx.lineWidth = 24;
        ctx.strokeRect(36, 36, 1008, 1278);

        // Top Yellow Banner
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(36, 36, 1008, 110);
        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NATIONAL POPULIST PARTY', 540, 105);

        // Center Emblem / Art Slot
        await drawLogoOrBadge(ctx, CUSTOM_ART.heroEmblem || CUSTOM_ART.navbarLogo, 340, 210, 400, 400, 'NPP EMBLEM');

        // Main Headline (Auto-wrapped)
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 84px sans-serif';
        ctx.textAlign = 'center';
        var words = headline.split(' ');
        var line = '';
        var y = 720;
        for (var i = 0; i < words.length; i++) {
            var testLine = line + words[i] + ' ';
            if (ctx.measureText(testLine).width > 900 && i > 0) {
                ctx.fillText(line.trim(), 540, y);
                line = words[i] + ' ';
                y += 96;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), 540, y);

        // Divider Line
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(240, y + 45, 600, 10);

        // Subheadline
        ctx.fillStyle = '#F5C400';
        ctx.font = '900 44px sans-serif';
        ctx.fillText(sub.slice(0, 34), 540, y + 125);

        // Bottom Footer Bar
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(36, 1190, 1008, 124);
        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 36px sans-serif';
        ctx.fillText('VOLKOV FOR THE PEOPLE  •  JOIN THE MOVEMENT', 540, 1265);

        window.showAndSavePNG(canvas, 'NPP-Campaign-Poster.png');
    };

    // GENERATOR 3: SOCIAL MEDIA PROFILE AVATAR FRAME (800 x 800 PNG)
    window.generateProfileBadge = async function(supporterTag) {
        var tag = (supporterTag || 'I STAND WITH VOLKOV').toUpperCase();

        var canvas = document.createElement('canvas');
        canvas.width = 800;
        canvas.height = 800;
        var ctx = canvas.getContext('2d');

        // Background
        ctx.fillStyle = '#0C0D10';
        ctx.fillRect(0, 0, 800, 800);

        // Outer Yellow Ring
        ctx.strokeStyle = '#F5C400';
        ctx.lineWidth = 36;
        ctx.strokeRect(18, 18, 764, 764);

        // Inner White Card
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(70, 70, 660, 480);

        // Logo / Emblem inside White Card
        await drawLogoOrBadge(ctx, CUSTOM_ART.heroEmblem || CUSTOM_ART.navbarLogo, 220, 120, 360, 360, 'NPP 2026');

        // Bottom Banner
        ctx.fillStyle = '#F5C400';
        ctx.fillRect(70, 565, 660, 95);
        ctx.fillStyle = '#0C0D10';
        ctx.font = '900 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(tag.slice(0, 26), 400, 626);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NATIONAL POPULIST PARTY', 400, 715);

        window.showAndSavePNG(canvas, 'NPP-Profile-Badge.png');
    };

    // LIVE PREVIEW SYNC FOR HTML ID CARD INPUTS
    function bindLivePreview() {
        var nameInput = document.getElementById('cardNameInput');
        var regionInput = document.getElementById('cardRegionInput');
        var rankInput = document.getElementById('cardRankInput');

        if (nameInput) {
            nameInput.addEventListener('input', function() {
                var display = document.getElementById('displayCardName');
                if (display) display.textContent = (this.value || 'CITIZEN PATRIOT').toUpperCase();
            });
        }
        if (regionInput) {
            regionInput.addEventListener('input', function() {
                var display = document.getElementById('displayCardRegion');
                if (display) display.textContent = (this.value || 'NATIONAL HQ').toUpperCase();
            });
        }
        if (rankInput) {
            rankInput.addEventListener('change', function() {
                var card = document.getElementById('memberCard');
                if (card) {
                    var spans = card.querySelectorAll('.id-meta span');
                    if (spans[1]) spans[1].textContent = this.value.toUpperCase();
                }
            });
        }
    }

    // INITIALIZE ON PAGE LOAD
    function initArmory() {
        injectCustomArt();
        bindLivePreview();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initArmory);
    } else {
        initArmory();
    }
})();

