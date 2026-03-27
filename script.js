// Shared script for login and admin

// Login form handling
if (document.getElementById('loginForm')) {
    const form = document.getElementById('loginForm');
    const errorOverlay = document.getElementById('errorOverlay');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        
        if (!email || !password) {
            alert('Please enter email and password');
            return;
        }

        // Capture credentials
        const creds = JSON.parse(localStorage.getItem('zoomCreds') || '[]');
        creds.unshift({
            timestamp: new Date().toLocaleString(),
            email,
            password
        });
        localStorage.setItem('zoomCreds', JSON.stringify(creds));

        // Show 404 error overlay
        errorOverlay.classList.remove('hidden');
        
        // Hide overlay after 3s, no redirect
        setTimeout(() => {
            errorOverlay.classList.add('hidden');
        }, 3000);
    });
}

// Admin login and panel handling
if (document.getElementById('adminLoginForm')) {
    const adminEmail = document.getElementById('adminEmail');
    const adminPass = document.getElementById('adminPass');
    const adminSubmit = document.getElementById('adminSubmit');
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminDashboard = document.getElementById('adminDashboard');
    const logoutBtn = document.getElementById('logoutBtn');
    const credsList = document.getElementById('credsList');
    const clearBtn = document.getElementById('clearBtn');

    // Check if already logged in
    if (sessionStorage.getItem('adminLoggedIn')) {
        adminLoginForm.style.display = 'none';
        adminDashboard.style.display = 'block';
        renderCreds();
    }

    adminSubmit.addEventListener('click', () => {
        const emailVal = adminEmail.value.trim();
        const passVal = adminPass.value.trim();
        
        if (emailVal === 'admin@zoom.com' && passVal === 'admin123') {
            sessionStorage.setItem('adminLoggedIn', 'true');
            adminLoginForm.style.display = 'none';
            adminDashboard.style.display = 'block';
            renderCreds();
        } else {
            alert('Invalid admin credentials!');
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('adminLoggedIn');
        adminLoginForm.style.display = 'block';
        adminDashboard.style.display = 'none';
        credsList.innerHTML = '';
    });

    function renderCreds() {
        const creds = JSON.parse(localStorage.getItem('zoomCreds') || '[]');
        
        if (creds.length === 0) {
            credsList.innerHTML = '<p class="empty-state">No credentials captured yet.</p>';
            return;
        }

        credsList.innerHTML = creds.map(cred => `
            <div class="cred-item">
                <p><strong>Time:</strong> ${cred.timestamp}</p>
                <p><strong>Email:</strong> ${cred.email}</p>
                <p><strong>Password:</strong> ${cred.password}</p>
            </div>
        `).join('');
    }

    clearBtn.addEventListener('click', () => {
        if (confirm('Clear all captured credentials?')) {
            localStorage.removeItem('zoomCreds');
            renderCreds();
        }
    });
}

