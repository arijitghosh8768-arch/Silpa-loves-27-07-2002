# 💖 Love Proposal Website v2
### (With full mobile touch support for the No button!)

---

## 📁 File Structure

```
love-proposal/
├── index.html              ← Landing page (envelope open animation)
├── pages/
│   ├── reasons.html        ← "Reasons I Love You" cards
│   ├── memories.html       ← Polaroid photo gallery
│   ├── letter.html         ← Typewriter love letter
│   └── proposal.html       ← The big question (Yes/No page)
├── css/
│   ├── style.css           ← All styles + mobile No button fix
│   └── animations.css      ← Keyframes & utilities
├── js/
│   ├── hearts.js           ← Floating hearts background
│   ├── main.js             ← Index page logic
│   ├── reasons.js          ← ✏️ Edit your reasons here
│   ├── memories.js         ← Photo lightbox
│   ├── letter.js           ← ✏️ Edit your letter here
│   └── proposal.js         ← No runs away (touch + mouse + click)
└── images/
    └── (put your photos here)
```

---

## 📱 Mobile No Button — How It Works

The No button now runs away on ALL devices:
- **Mobile (touch)** — `touchstart` fires instantly when you tap it → jumps away before your finger lifts
- **Desktop (mouse)** — `mouseenter` fires as cursor approaches → jumps before you can click
- **Fallback** — `click` also moves it just in case

It uses `position: fixed` so it can escape anywhere on the full screen, not just inside a card.

---

## ✏️ How to Personalise

### Her Name (index.html)
Edit the `<span class="name-letter">` letters in `index.html`, or change them to spell her name.

### Reasons (js/reasons.js)
Edit the `REASONS` array:
```js
{ emoji: '😊', title: 'Your Smile', desc: 'Your own words here...' },
```

### Photos (pages/memories.html)
1. Add images to the `images/` folder
2. Replace `<div class="polaroid-img placeholder-img">` with:
```html
<img src="../images/photo1.jpg" class="polaroid-img" alt="">
```

### Letter (js/letter.js)
Edit `LETTER_PARAGRAPHS` array with your own words.

### The Question (pages/proposal.html)
Edit the `<h1 class="proposal-question">` text.

---

## 🚀 Deploy to Vercel

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Open terminal inside the love-proposal folder, then:
vercel login
vercel

# OR drag & drop the folder at:
# https://vercel.com/new
```

---

## 🌐 Open Locally

Just double-click `index.html` — no server needed!

Made with 💖
