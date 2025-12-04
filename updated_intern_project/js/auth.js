/* $(document).ready(function() {
    // Check if user is already logged in
    checkAuthStatus();

    // Tab switching
    $('#login-tab').click(function(e) {
        e.preventDefault();
        showLoginForm();
    });

    $('#signup-tab').click(function(e) {
        e.preventDefault();
        showSignupForm();
    });

    // Login form submission
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        loginUser();
    });

    // Signup form submission
    $('#signupForm').submit(function(e) {
        e.preventDefault();
        registerUser();
    });
});

function showLoginForm() {
    $('#login-form').show();
    $('#signup-form').hide();
    $('#login-tab').addClass('active');
    $('#signup-tab').removeClass('active');
    $('#message').html('');
    // Clear signup form
    $('#signupUsername').val('');
    $('#signupEmail').val('');
    $('#signupPassword').val('');
}

function showSignupForm() {
    $('#login-form').hide();
    $('#signup-form').show();
    $('#signup-tab').addClass('active');
    $('#login-tab').removeClass('active');
    $('#message').html('');
    // Clear login form
    $('#loginUsername').val('');
    $('#loginPassword').val('');
}

function checkAuthStatus() {
    const token = localStorage.getItem('auth_token');
    if (token) {
        window.location.href = 'profile.html';
    }
}

function loginUser() {
    const username = $('#loginUsername').val().trim();
    const password = $('#loginPassword').val();

    // Basic validation
    if (!username || !password) {
        showMessage('Please fill in all fields', 'danger');
        return;
    }

    $.ajax({
        url: 'php/login.php',
        type: 'POST',
        dataType: 'json',
        data: {
            username: username,
            password: password
        },
        success: function(response) {
            if (response.success) {
                localStorage.setItem('auth_token', response.token);
                localStorage.setItem('user_data', JSON.stringify(response.user));
                window.location.href = 'profile.html';
            } else {
                showMessage(response.message || 'Login failed', 'danger');
            }
        },
        error: function(xhr, status, error) {
            console.error('Login error:', error);
            showMessage('An error occurred during login. Please try again.', 'danger');
        }
    });
}

function registerUser() {
    const username = $('#signupUsername').val().trim();
    const email = $('#signupEmail').val().trim();
    const password = $('#signupPassword').val();

    // Basic validation
    if (!username || !email || !password) {
        showMessage('Please fill in all fields', 'danger');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'danger');
        return;
    }

    if (!validateEmail(email)) {
        showMessage('Please enter a valid email address', 'danger');
        return;
    }

    $.ajax({
        url: 'php/register.php',
        type: 'POST',
        dataType: 'json',
        data: {
            username: username,
            email: email,
            password: password
        },
        success: function(response) {
            if (response.success) {
                showMessage(response.message || 'Registration successful! Please login.', 'success');
                // Auto-fill login form after successful registration
                showLoginForm();
                $('#loginUsername').val(username);
            } else {
                showMessage(response.message || 'Registration failed', 'danger');
            }
        },
        error: function(xhr, status, error) {
            console.error('Registration error:', error);
            showMessage('An error occurred during registration. Please try again.', 'danger');
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
    $('#message').html(`
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `);
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            $('.alert').alert('close');
        }, 5000);
    }
}

// Make functions globally available if needed
window.showLoginForm = showLoginForm;
window.showSignupForm = showSignupForm; */




$(document).ready(function() {
    // Check if user is already logged in
    checkAuthStatus();

    // Form switching between login and signup
    $('.switch-form').click(function(e) {
        e.preventDefault();
        const targetForm = $(this).data('form');
        
        if (targetForm === 'signup') {
            showSignupForm();
        } else {
            showLoginForm();
        }
    });

    // Password visibility toggle
    $('.password-toggle').click(function() {
        const passwordInput = $(this).siblings('input');
        const icon = $(this).find('i');
        
        if (passwordInput.attr('type') === 'password') {
            passwordInput.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            passwordInput.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });

    // Password strength checker for signup
    $('#signupPassword').on('input', function() {
        checkPasswordStrength($(this).val());
    });

    // Login form submission
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        loginUser();
    });

    // Signup form submission
    $('#signupForm').submit(function(e) {
        e.preventDefault();
        registerUser();
    });

    // Social login buttons
    $('.btn-google').click(function() {
        showMessage('Google authentication would be implemented here', 'success');
    });

    $('.btn-github').click(function() {
        showMessage('GitHub authentication would be implemented here', 'success');
    });

    // Forgot password link
    $('.forgot-link').click(function(e) {
        e.preventDefault();
        showMessage('Password reset feature would be implemented here', 'success');
    });
});

function showLoginForm() {
    // Toggle form visibility with animation
    $('#signup-card').fadeOut(300, function() {
        $('#login-card').fadeIn(300);
    });
    
    // Clear signup form
    $('#signupUsername').val('');
    $('#signupEmail').val('');
    $('#signupPassword').val('');
    resetPasswordRequirements();
    
    hideMessage();
}

function showSignupForm() {
    // Toggle form visibility with animation
    $('#login-card').fadeOut(300, function() {
        $('#signup-card').fadeIn(300);
    });
    
    // Clear login form
    $('#loginUsername').val('');
    $('#loginPassword').val('');
    
    hideMessage();
}

function checkAuthStatus() {
    const token = localStorage.getItem('auth_token');
    if (token) {
        window.location.href = 'profile.html';
    }
}

function loginUser() {
    const username = $('#loginUsername').val().trim();
    const password = $('#loginPassword').val();

    // Basic validation
    if (!username || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    // Show loading state
    const loginBtn = $('#loginForm .btn-submit');
    const originalText = loginBtn.html();
    loginBtn.html('<i class="fas fa-spinner fa-spin"></i> Logging in...').prop('disabled', true);

    $.ajax({
        url: 'php/login.php',
        type: 'POST',
        dataType: 'json',
        data: {
            username: username,
            password: password
        },
        success: function(response) {
            if (response.success) {
                localStorage.setItem('auth_token', response.token);
                localStorage.setItem('user_data', JSON.stringify(response.user));
                showMessage('Login successful! Redirecting...', 'success');
                
                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'profile.html';
                }, 1500);
            } else {
                showMessage(response.message || 'Login failed', 'error');
                loginBtn.html(originalText).prop('disabled', false);
            }
        },
        error: function(xhr, status, error) {
            console.error('Login error:', error);
            showMessage('An error occurred during login. Please try again.', 'error');
            loginBtn.html(originalText).prop('disabled', false);
        }
    });
}

function registerUser() {
    const username = $('#signupUsername').val().trim();
    const email = $('#signupEmail').val().trim();
    const password = $('#signupPassword').val();

    // Basic validation
    if (!username || !email || !password) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters long', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showMessage('Please enter a valid email address', 'error');
        return;
    }

    if (!$('#termsCheck').is(':checked')) {
        showMessage('Please agree to the terms and conditions', 'error');
        return;
    }

    // Show loading state
    const signupBtn = $('#signupForm .btn-submit');
    const originalText = signupBtn.html();
    signupBtn.html('<i class="fas fa-spinner fa-spin"></i> Creating account...').prop('disabled', true);

    $.ajax({
        url: 'php/register.php',
        type: 'POST',
        dataType: 'json',
        data: {
            username: username,
            email: email,
            password: password
        },
        success: function(response) {
            if (response.success) {
                showMessage(response.message || 'Registration successful!', 'success');
                
                // Auto-fill login form after successful registration
                setTimeout(() => {
                    showLoginForm();
                    $('#loginUsername').val(username);
                    signupBtn.html(originalText).prop('disabled', false);
                    
                    // Reset signup form
                    $('#signupForm')[0].reset();
                    resetPasswordRequirements();
                }, 2000);
            } else {
                showMessage(response.message || 'Registration failed', 'error');
                signupBtn.html(originalText).prop('disabled', false);
            }
        },
        error: function(xhr, status, error) {
            console.error('Registration error:', error);
            showMessage('An error occurred during registration. Please try again.', 'error');
            signupBtn.html(originalText).prop('disabled', false);
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showMessage(message, type) {
    const messageContainer = $('#message');
    messageContainer.removeClass('message-success message-error');
    messageContainer.addClass(`message-${type} show`);
    messageContainer.text(message);
    
    // Auto hide after 5 seconds for success messages
    if (type === 'success') {
        setTimeout(hideMessage, 5000);
    }
}

function hideMessage() {
    $('#message').removeClass('show');
}

function checkPasswordStrength(password) {
    let strength = 0;
    
    // Check password length
    if (password.length >= 6) {
        strength += 1;
        $('#req-length i').css('color', '#1DD1A1');
    } else {
        $('#req-length i').css('color', '#FF6B6B');
    }
    
    // Check for uppercase letters
    if (/[A-Z]/.test(password)) {
        strength += 1;
        $('#req-uppercase i').css('color', '#1DD1A1');
    } else {
        $('#req-uppercase i').css('color', '#FF6B6B');
    }
    
    // Check for numbers
    if (/[0-9]/.test(password)) {
        strength += 1;
        $('#req-number i').css('color', '#1DD1A1');
    } else {
        $('#req-number i').css('color', '#FF6B6B');
    }
    
    // Update strength bar
    const strengthPercent = (strength / 3) * 100;
    $('#passwordStrength').css('width', `${strengthPercent}%`);
    
    // Update strength text and color
    const strengthText = $('#passwordStrengthText');
    if (strength === 0) {
        $('#passwordStrength').css('background-color', '#FF6B6B');
        strengthText.text('Very Weak').css('color', '#FF6B6B');
    } else if (strength === 1) {
        $('#passwordStrength').css('background-color', '#FF9F43');
        strengthText.text('Weak').css('color', '#FF9F43');
    } else if (strength === 2) {
        $('#passwordStrength').css('background-color', '#FECA57');
        strengthText.text('Moderate').css('color', '#FECA57');
    } else {
        $('#passwordStrength').css('background-color', '#1DD1A1');
        strengthText.text('Strong').css('color', '#1DD1A1');
    }
}

function resetPasswordRequirements() {
    $('#passwordStrength').css('width', '0%');
    $('#passwordStrengthText').text('Password strength').css('color', '#7F8C8D');
    $('.password-requirements li i').css('color', '#7F8C8D');
}

// Make functions globally available if needed
window.showLoginForm = showLoginForm;
window.showSignupForm = showSignupForm;