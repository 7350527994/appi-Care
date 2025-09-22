// Toggle password visibility
        function togglePassword() {
            const passwordInput = document.getElementById('password');
            const toggleBtn = document.querySelector('.password-toggle');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                toggleBtn.textContent = '🙈';
            } else {
                passwordInput.type = 'password';
                toggleBtn.textContent = '👁️';
            }
        }

        // Form validation and submission
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const emailError = document.getElementById('emailError');
            const passwordError = document.getElementById('passwordError');
            const loginData = {
                email: email,
                password: password
            };
            
            // Reset error messages
            emailError.style.display = 'none';
            passwordError.style.display = 'none';
            
            let isValid = true;
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                emailError.style.display = 'block';
                isValid = false;
            }
            
            // Password validation
            if (password.length < 6) {
                passwordError.style.display = 'block';
                isValid = false;
            }
            
            if (isValid) {
                // Simulate login process
                const loginBtn = document.querySelector('.login-btn');
                loginBtn.textContent = 'Signing In...';
                loginBtn.disabled = true;
                
                fetch('http://localhost:8080/api/users/signin', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(loginData)
                })
                .then(response => response.json())
                .then(result => {
                    //console.log(result);
                    if (result.message && result.message.includes('Login successful')) {
                        //console.log(result);
                        setTimeout(() => {
                            //console.log(result);
                            alert('Login successful!');
                            loginBtn.textContent = 'Sign In';
                            loginBtn.disabled = false;

                            // redirect to dashboard or home page
                            window.location.href = '/welcome';
                        }, 1000);
                    } else {
                        throw new Error(result.message || 'Invalid login');
                    }
                })
                .catch(error => {
                    alert(error.message);
                    loginBtn.textContent = 'Sign In';
                    loginBtn.disabled = false;
                });
            }
        });

        // Register function
        function register() {
            //alert('Redirecting to registration page... (This is a demo)');
            window.location.href = "register"; 
        }

        // Forgot password function
        function forgotPassword() {
            const email = prompt('Please enter your email address:');
            if (email) {
                alert(`Password reset link sent to ${email} (This is a demo)`);
            }
        }

        // Add smooth animations on input focus
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentNode.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentNode.style.transform = 'scale(1)';
            });
        });