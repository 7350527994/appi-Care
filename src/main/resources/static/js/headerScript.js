// -----------------------------
// Navigation Functions
// -----------------------------

function setActive(element, module) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Add active class to clicked item
    element.classList.add('active');

    // Navigate to module
    navigateToModule(module);
}

function navigateToModule(module) {
    const moduleNames = {
        'patients': '/patient',
        'doctors': 'Doctor Management',
        'appointments': 'Appointments System',
        'treatments': 'Treatment Records',
        'records': 'Medical Records',
        'billing': 'Billing & Reports',
        'reports': 'Reports Dashboard',
        'settings': 'System Settings'
    };

    //alert(`Opening ${moduleNames[module]} Module...\n(This would navigate to the specific module)`);
    window.location.href = moduleNames[module];
}

function openProfile() {
    alert('Opening User Profile...\n(This would show user profile settings and information)');
}

function logout() {
    popup.confirm(
        'Are you sure you want to logout?',
        () => {
            //window.location.href = '/login'; // Redirect to login page
            fetch('http://localhost:8080/api/users/logout', {
            method: "POST"
            })
            .then(res => res.json())
            .then(data => {
                window.location.href = "/login";
            })
            .catch(err => console.error(err));
        }
    );
}

// -----------------------------
// Page Animations on Load
// -----------------------------
window.addEventListener('load', function() {
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// -----------------------------
// Enhanced hover effects
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {
    // Add hover effects
    document.querySelectorAll('.dashboard-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Fetch user info and update header
    fetch("http://localhost:8080/api/users/session-user")
        .then(res => res.json())
        .then(data => {
            document.querySelector(".user-name").textContent = "Dr. " + data.firstName;
        })
        .catch(err => {
            console.error(err);
            return false;
            // Optionally redirect to login if not logged in
            //window.location.href = "/login";
        });
});
