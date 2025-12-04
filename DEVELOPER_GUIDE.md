# KLYQ Website - Developer Guide

## 🚀 Quick Start

### Viewing the Website Locally

1. **Simple HTTP Server (Python)**:
   ```bash
   python -m http.server 8000
   ```
   Then visit: `http://localhost:8000`

2. **Node.js HTTP Server**:
   ```bash
   npx http-server -p 8000
   ```

3. **VS Code Live Server**:
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

4. **Direct File Open**:
   - Simply open `index.html` in your browser
   - Note: Some features may not work without a server

## 📁 File Structure Explained

```
klyq-website/
│
├── index.html              # Main landing page
│   └── Sections: Hero, How It Works, Features, Why KLYQ, Testimonials, CTA
│
├── gift-ring.html          # NFC scan result page (dynamic template)
│   └── Sections: Balance display, Transactions, FAQ, Actions
│
├── admin.html              # Admin panel UI (mockup - needs backend)
│   └── Sections: Login form, Dashboard, Search, Ring details
│
├── about.html              # Company information
│   └── Sections: Mission, Vision, Services, Values, Partners, Team
│
├── contact.html            # Contact form and info
│   └── Sections: Form, Contact cards, Map, FAQ
│
├── css/
│   └── style.css          # All styles (42KB)
│       ├── CSS Variables
│       ├── Reset & Base
│       ├── Components
│       ├── Page-specific styles
│       └── Responsive breakpoints
│
├── js/
│   └── main.js            # All JavaScript (13KB)
│       ├── Navigation
│       ├── Animations
│       ├── Form handling
│       ├── Admin mockup functions
│       └── Utilities
│
├── README.md              # Complete project documentation
├── SITE_OVERVIEW.md       # Visual structure guide
└── DEVELOPER_GUIDE.md     # This file
```

## 🎨 Customization Guide

### Changing Colors

**Switch from Gold to Blue accent:**

In `css/style.css`, find the `:root` section and change:
```css
/* FROM */
--color-accent: var(--color-gold);
--color-accent-light: var(--color-gold-light);
--color-accent-dark: var(--color-gold-dark);

/* TO */
--color-accent: var(--color-blue);
--color-accent-light: var(--color-blue-light);
--color-accent-dark: var(--color-blue-dark);
```

**Add a new accent color:**
```css
:root {
    --color-purple: #8B5CF6;
    --color-purple-light: #A78BFA;
    --color-purple-dark: #7C3AED;
    
    --color-accent: var(--color-purple);
    --color-accent-light: var(--color-purple-light);
    --color-accent-dark: var(--color-purple-dark);
}
```

### Updating Content

**Logo:**
```html
<!-- In all HTML files, find: -->
<a href="index.html" class="logo">KLYQ</a>

<!-- Replace with image: -->
<a href="index.html" class="logo">
    <img src="images/logo.png" alt="KLYQ Logo">
</a>
```

**Contact Information:**
Search for these in all HTML files:
- `info@klyq.se` - Email address
- `+46 70 782 50 82` - Phone number
- `Sweden` - Location

**Social Media Links:**
Find and update in footer and contact page:
```html
<a href="https://facebook.com/klyq" aria-label="Facebook">
<a href="https://instagram.com/klyq" aria-label="Instagram">
<a href="https://linkedin.com/company/klyq" aria-label="LinkedIn">
<a href="https://twitter.com/klyq" aria-label="Twitter">
```

### Adding Images

**Replace placeholder icons with images:**

1. Create an `images/` directory
2. Add your images
3. Replace icon placeholders:

```html
<!-- FROM (icon) -->
<div class="ring-circle">
    <i class="fas fa-ring"></i>
</div>

<!-- TO (image) -->
<div class="ring-circle">
    <img src="images/ring-hero.png" alt="KLYQ NFC Ring">
</div>
```

**Optimize images before adding:**
- Use WebP format for web
- Compress images (TinyPNG, ImageOptim)
- Use appropriate sizes (no larger than needed)
- Add responsive images with srcset

## 🔌 Backend Integration Points

### API Endpoints Needed

```javascript
// Gift Ring Page
GET  /api/rings/:ringId
     → Returns: { ringId, balance, currency, validUntil, status, holder, transactions[] }

// Admin Dashboard
POST /api/auth/login
     → Body: { email, password }
     → Returns: { token, user }

GET  /api/admin/stats
     → Returns: { totalRings, totalBalance, todayTransactions, activeUsers }

GET  /api/admin/rings/:ringId
     → Returns: Ring details with full transaction history

POST /api/admin/rings/:ringId/balance
     → Body: { amount, type: 'add'|'subtract', note }
     → Returns: Updated ring data

POST /api/admin/rings/:ringId/freeze
     → Body: { reason }
     → Returns: Updated ring status

// Contact Form
POST /api/contact
     → Body: { name, email, phone, subject, message, newsletter }
     → Returns: { success: true, message }
```

### Environment Variables

Create a `.env` file:
```env
# API Configuration
API_BASE_URL=https://api.klyq.se
API_VERSION=v1

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=klyq
DB_USER=klyq_admin
DB_PASSWORD=your_secure_password

# Email Service
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your_api_key
EMAIL_FROM=noreply@klyq.se

# Security
JWT_SECRET=your_jwt_secret_key
SESSION_SECRET=your_session_secret
CORS_ORIGIN=https://klyq.se

# Payment Gateway
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

### Connecting JavaScript to Backend

**Example: Gift Ring Page**

```javascript
// In gift-ring.html, add at the end:
<script>
// Get ring ID from URL (e.g., /gift-ring.html?id=KLYQ-GC-2025-00142)
const urlParams = new URLSearchParams(window.location.search);
const ringId = urlParams.get('id');

if (ringId) {
    // Fetch real data
    fetch(`/api/rings/${ringId}`)
        .then(response => response.json())
        .then(data => {
            // Update balance
            document.querySelector('.balance-amount').textContent = 
                `${data.balance} `;
            
            // Update ring ID
            document.querySelector('.ring-id-display').textContent = 
                data.ringId;
            
            // Update transactions
            updateTransactionsList(data.transactions);
        })
        .catch(error => {
            console.error('Error fetching ring data:', error);
            showErrorMessage();
        });
}
</script>
```

**Example: Admin Login**

```javascript
// Replace mockup function in js/main.js:
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Show dashboard
            document.getElementById('loginSection').style.display = 'none';
            document.getElementById('dashboardSection').style.display = 'block';
            
            // Load dashboard data
            loadDashboardData();
        } else {
            alert('Invalid credentials');
        }
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
    }

    return false;
}
```

## 🛠️ Common Modifications

### Add a New Page

1. **Create HTML file** (e.g., `services.html`)
2. **Copy structure** from existing page
3. **Update navigation** in all pages:
   ```html
   <li><a href="services.html">Services</a></li>
   ```
4. **Add content sections**
5. **Test responsive behavior**

### Modify Responsive Breakpoints

In `css/style.css`:
```css
/* Current breakpoints */
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }

/* Add new breakpoint */
@media (max-width: 1024px) {
    /* iPad Pro and smaller laptops */
}
```

### Add Animation

```css
/* Define animation */
@keyframes slideInUp {
    from {
        transform: translateY(50px);
        opacity: 0;
    }
    to {
        transform: translateY(0);
        opacity: 1;
    }
}

/* Apply to element */
.new-element {
    animation: slideInUp 0.6s ease forwards;
}
```

## 🐛 Debugging Tips

### Common Issues

**1. Styles not loading:**
- Check file path: `<link rel="stylesheet" href="css/style.css">`
- Verify CSS file exists
- Clear browser cache (Ctrl+Shift+R)

**2. JavaScript not working:**
- Open browser console (F12)
- Check for errors
- Verify file path: `<script src="js/main.js"></script>`

**3. Responsive layout broken:**
- Check viewport meta tag exists:
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ```
- Test with browser DevTools responsive mode

**4. Icons not showing:**
- Verify Font Awesome CDN link is present
- Check internet connection
- Use correct icon classes: `<i class="fas fa-icon-name"></i>`

### Browser DevTools

**Useful shortcuts:**
- `F12` - Open DevTools
- `Ctrl+Shift+C` - Inspect element
- `Ctrl+Shift+M` - Toggle responsive mode
- `Ctrl+Shift+R` - Hard refresh

**Console commands:**
```javascript
// Test if JavaScript loaded
console.log('KLYQ loaded:', typeof handleLogin !== 'undefined');

// Check CSS variables
getComputedStyle(document.documentElement).getPropertyValue('--color-accent');

// Test responsive
window.innerWidth  // Current viewport width
```

## 📦 Deployment Checklist

### Pre-Deployment

- [ ] Test all pages in multiple browsers
- [ ] Verify responsive design on mobile
- [ ] Check all links work
- [ ] Optimize images (compress, proper formats)
- [ ] Minify CSS and JS for production
- [ ] Add real content (replace lorem ipsum)
- [ ] Update meta descriptions for SEO
- [ ] Add favicon
- [ ] Add robots.txt
- [ ] Add sitemap.xml
- [ ] Test forms work correctly
- [ ] Verify accessibility (WAVE, Lighthouse)

### Production Optimizations

**Minify CSS:**
```bash
# Using cssnano (npm)
npm install -g cssnano-cli
cssnano css/style.css css/style.min.css
```

**Minify JavaScript:**
```bash
# Using terser (npm)
npm install -g terser
terser js/main.js -o js/main.min.js -c -m
```

**Update HTML references:**
```html
<!-- Development -->
<link rel="stylesheet" href="css/style.css">
<script src="js/main.js"></script>

<!-- Production -->
<link rel="stylesheet" href="css/style.min.css">
<script src="js/main.min.js"></script>
```

### Deployment Platforms

**Netlify (Recommended):**
1. Connect GitHub repository
2. Build command: (none needed)
3. Publish directory: `/`
4. Deploy!

**Manual Upload:**
1. Zip entire project
2. Upload to hosting via FTP/SFTP
3. Extract files
4. Point domain to directory

## 🔒 Security Notes

### Before Going Live

1. **Never commit sensitive data:**
   - API keys
   - Database credentials
   - Admin passwords

2. **Use environment variables:**
   - Create `.env` file (add to `.gitignore`)
   - Use dotenv package for loading

3. **Enable HTTPS:**
   - Use Let's Encrypt (free SSL)
   - Redirect HTTP to HTTPS

4. **Implement rate limiting:**
   - Prevent brute force attacks
   - Limit API requests per IP

5. **Sanitize inputs:**
   - Validate all form data
   - Prevent XSS attacks
   - Use parameterized queries

## 📚 Additional Resources

### Documentation
- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [JavaScript.info](https://javascript.info)

### Tools
- [Can I Use](https://caniuse.com) - Browser compatibility
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Performance audit
- [WAVE](https://wave.webaim.org) - Accessibility checker

### Libraries to Consider
- **Charts**: Chart.js, ECharts
- **Forms**: Formik, React Hook Form
- **Animations**: GSAP, Anime.js
- **Icons**: Font Awesome, Heroicons
- **Payments**: Stripe, Klarna

## 💡 Tips for Success

1. **Keep it simple** - Don't over-engineer
2. **Test early, test often** - On real devices
3. **Performance matters** - Optimize images and code
4. **Accessibility first** - Make it usable for everyone
5. **Document changes** - Help future developers
6. **Version control** - Use Git from day one
7. **Mobile-first** - Design for small screens first
8. **Progressive enhancement** - Start with basics, add features

## 🆘 Getting Help

If you encounter issues:
1. Check browser console for errors
2. Review the README.md
3. Search for similar issues online
4. Contact KLYQ development team: info@klyq.se

---

**Happy coding! 🚀**