// /* $(document).ready(function() {
//     checkAuthAndLoadProfile();
// });

// function checkAuthAndLoadProfile() {
//     const token = localStorage.getItem('auth_token');
//     const userData = localStorage.getItem('user_data');
    
//     if (!token || !userData) {
//         // Not logged in
//         $('#profile-content').hide();
//         $('#not-logged-in').show();
//         return;
//     }
    
//     try {
//         const user = JSON.parse(userData);
        
//         // Display user information
//         $('#profile-username').text(user.username);
//         $('#profile-email').text(user.email);
//         $('#user-id').text(user.id);
//         $('#member-since').text('Today'); // You can modify this to show actual date
        
//         // Show profile content
//         $('#profile-content').show();
//         $('#not-logged-in').hide();
//     } catch (error) {
//         console.error('Error parsing user data:', error);
//         logout();
//     }
// }

// function logout() {
//     // Clear local storage
//     localStorage.removeItem('auth_token');
//     localStorage.removeItem('user_data');
    
//     // Redirect to login page
//     window.location.href = 'index.html';
// }

// // Make logout function globally available
// window.logout = logout; */


// $(document).ready(function() {
//     checkAuthAndLoadProfile();
    
//     // Profile form submission
//     $('#profileForm').submit(function(e) {
//         e.preventDefault();
//         updateProfile();
//     });
    
//     // Change password form submission
//     $('#changePasswordForm').submit(function(e) {
//         e.preventDefault();
//         changePassword();
//     });
    
//     // Validate password match
//     $('#newPassword, #confirmPassword').on('keyup', function() {
//         validatePasswordMatch();
//     });
// });

// let isEditMode = false;
// let currentUser = null;

// function checkAuthAndLoadProfile() {
//     const token = localStorage.getItem('auth_token');
//     const userData = localStorage.getItem('user_data');
    
//     if (!token || !userData) {
//         redirectToLogin();
//         return;
//     }
    
//     try {
//         currentUser = JSON.parse(userData);
//         loadUserProfile();
//     } catch (error) {
//         console.error('Error parsing user data:', error);
//         logout();
//     }
// }

// function loadUserProfile() {
//     if (!currentUser) return;
    
//     // Show loading
//     $('#profile-username').html('<i class="fas fa-spinner fa-spin me-2"></i>Loading...');
    
//     $.ajax({
//         url: 'php/get_profile.php',
//         type: 'GET',
//         dataType: 'json',
//         data: { user_id: currentUser.id },
//         headers: {
//             'Authorization': 'Bearer ' + localStorage.getItem('auth_token')
//         },
//         success: function(response) {
//             if (response.success) {
//                 displayProfile(response.profile);
//                 // Update local storage with full profile data
//                 localStorage.setItem('user_data', JSON.stringify(response.profile));
//                 currentUser = response.profile;
//             } else {
//                 showMessage(response.message || 'Failed to load profile', 'danger');
//                 if (response.redirect) {
//                     setTimeout(() => logout(), 2000);
//                 }
//             }
//         },
//         error: function(xhr, status, error) {
//             console.error('Profile load error:', error);
//             showMessage('Error loading profile data', 'danger');
//             // Display basic info from local storage
//             displayBasicInfo();
//         }
//     });
// }

// function displayProfile(profile) {
//     // Basic info
//     $('#profile-username').text(profile.username);
//     $('#profile-email').text(profile.email);
//     $('#profile-id').text(profile.id);
//     $('#member-since').text(formatDate(profile.created_at));
//     $('#account-created-date').text(formatDate(profile.created_at));
    
//     // Update avatar with initials
//     const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.username)}&background=0D8ABC&color=fff&size=150`;
//     $('#profile-avatar').attr('src', avatarUrl);
    
//     // View mode display
//     $('#view-fullname').text(profile.fullname || 'Not set');
//     $('#view-phone').text(profile.phone || 'Not set');
//     $('#view-address').text(profile.address || 'Not set');
//     $('#view-dob').text(profile.dob ? formatDate(profile.dob) : 'Not set');
//     $('#view-gender').text(profile.gender || 'Not set');
//     $('#view-bio').text(profile.bio || 'No bio provided');
    
//     // Edit mode form fields
//     $('#fullname').val(profile.fullname || '');
//     $('#phone').val(profile.phone || '');
//     $('#address').val(profile.address || '');
//     $('#dob').val(profile.dob || '');
//     $('#bio').val(profile.bio || '');
    
//     // Set gender radio button
//     $('input[name="gender"]').prop('checked', false);
//     if (profile.gender) {
//         $(`input[name="gender"][value="${profile.gender}"]`).prop('checked', true);
//     }
// }

// function displayBasicInfo() {
//     if (!currentUser) return;
    
//     $('#profile-username').text(currentUser.username);
//     $('#profile-email').text(currentUser.email);
//     $('#profile-id').text(currentUser.id);
//     $('#member-since').text('Today');
// }

// function toggleEditMode() {
//     isEditMode = !isEditMode;
    
//     if (isEditMode) {
//         $('#view-mode').hide();
//         $('#edit-mode').show();
//         $('#edit-toggle-btn').html('<i class="fas fa-eye me-1"></i> View Mode');
//         $('#edit-toggle-btn').removeClass('btn-light').addClass('btn-info');
//     } else {
//         $('#view-mode').show();
//         $('#edit-mode').hide();
//         $('#edit-toggle-btn').html('<i class="fas fa-pen me-1"></i> Edit Mode');
//         $('#edit-toggle-btn').removeClass('btn-info').addClass('btn-light');
//     }
// }

// function updateProfile() {
//     if (!currentUser) return;
    
//     const formData = {
//         user_id: currentUser.id,
//         fullname: $('#fullname').val().trim(),
//         phone: $('#phone').val().trim(),
//         address: $('#address').val().trim(),
//         dob: $('#dob').val(),
//         gender: $('input[name="gender"]:checked').val(),
//         bio: $('#bio').val().trim()
//     };
    
//     // Validate bio length
//     if (formData.bio.length > 500) {
//         showMessage('Bio cannot exceed 500 characters', 'danger');
//         return;
//     }
    
//     showMessage('Updating profile...', 'info');
    
//     $.ajax({
//         url: 'php/update_profile.php',
//         type: 'POST',
//         dataType: 'json',
//         data: formData,
//         headers: {
//             'Authorization': 'Bearer ' + localStorage.getItem('auth_token')
//         },
//         success: function(response) {
//             if (response.success) {
//                 showMessage('Profile updated successfully!', 'success');
//                 // Reload profile data
//                 loadUserProfile();
//                 toggleEditMode(); // Switch back to view mode
//             } else {
//                 showMessage(response.message || 'Update failed', 'danger');
//             }
//         },
//         error: function(xhr, status, error) {
//             console.error('Update error:', error);
//             showMessage('Error updating profile', 'danger');
//         }
//     });
// }

// function openChangePasswordModal() {
//     $('#changePasswordModal').modal('show');
//     $('#changePasswordForm')[0].reset();
//     $('#password-message').html('');
// }

// function validatePasswordMatch() {
//     const newPass = $('#newPassword').val();
//     const confirmPass = $('#confirmPassword').val();
    
//     if (newPass && confirmPass) {
//         if (newPass === confirmPass) {
//             $('#password-message').html(
//                 '<div class="alert alert-success py-2"><i class="fas fa-check me-1"></i>Passwords match</div>'
//             );
//             return true;
//         } else {
//             $('#password-message').html(
//                 '<div class="alert alert-danger py-2"><i class="fas fa-times me-1"></i>Passwords do not match</div>'
//             );
//             return false;
//         }
//     }
//     return false;
// }

// function changePassword() {
//     const currentPassword = $('#currentPassword').val();
//     const newPassword = $('#newPassword').val();
//     const confirmPassword = $('#confirmPassword').val();
    
//     // Validation
//     if (!currentPassword || !newPassword || !confirmPassword) {
//         showPasswordMessage('Please fill all fields', 'danger');
//         return;
//     }
    
//     if (newPassword.length < 6) {
//         showPasswordMessage('New password must be at least 6 characters', 'danger');
//         return;
//     }
    
//     if (newPassword !== confirmPassword) {
//         showPasswordMessage('Passwords do not match', 'danger');
//         return;
//     }
    
//     if (!currentUser) {
//         showPasswordMessage('User not authenticated', 'danger');
//         return;
//     }
    
//     showPasswordMessage('Changing password...', 'info');
    
//     $.ajax({
//         url: 'php/update_profile.php',
//         type: 'POST',
//         dataType: 'json',
//         data: {
//             action: 'change_password',
//             user_id: currentUser.id,
//             current_password: currentPassword,
//             new_password: newPassword
//         },
//         headers: {
//             'Authorization': 'Bearer ' + localStorage.getItem('auth_token')
//         },
//         success: function(response) {
//             if (response.success) {
//                 showPasswordMessage('Password changed successfully!', 'success');
//                 setTimeout(() => {
//                     $('#changePasswordModal').modal('hide');
//                     $('#changePasswordForm')[0].reset();
//                     $('#password-message').html('');
//                 }, 1500);
//             } else {
//                 showPasswordMessage(response.message || 'Password change failed', 'danger');
//             }
//         },
//         error: function(xhr, status, error) {
//             console.error('Password change error:', error);
//             showPasswordMessage('Error changing password', 'danger');
//         }
//     });
// }

// function showPasswordMessage(message, type) {
//     const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
//     const icon = type === 'success' ? 'fa-check' : 'fa-exclamation-triangle';
    
//     $('#password-message').html(`
//         <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
//             <i class="fas ${icon} me-2"></i>${message}
//             <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
//         </div>
//     `);
// }

// function changeAvatar() {
//     // This would typically open a file picker
//     showMessage('Avatar change functionality coming soon!', 'info');
// }

// function formatDate(dateString) {
//     if (!dateString) return 'N/A';
    
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'long',
//         day: 'numeric'
//     });
// }

// function showMessage(message, type) {
//     const alertClass = type === 'success' ? 'alert-success' : 
//                       type === 'danger' ? 'alert-danger' : 
//                       type === 'warning' ? 'alert-warning' : 'alert-info';
//     const icon = type === 'success' ? 'fa-check-circle' : 
//                 type === 'danger' ? 'fa-exclamation-circle' : 
//                 type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle';
    
//     $('#message').html(`
//         <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
//             <i class="fas ${icon} me-2"></i>${message}
//             <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
//         </div>
//     `);
    
//     // Auto-hide success messages after 3 seconds
//     if (type === 'success') {
//         setTimeout(() => {
//             $('.alert').alert('close');
//         }, 3000);
//     }
// }

// function logout() {
//     // Clear local storage
//     localStorage.removeItem('auth_token');
//     localStorage.removeItem('user_data');
    
//     // Optionally call server-side logout
//     $.ajax({
//         url: 'php/logout.php',
//         type: 'POST',
//         dataType: 'json'
//     }).always(function() {
//         // Redirect to login page
//         window.location.href = 'index.html';
//     });
// }

// function redirectToLogin() {
//     window.location.href = 'index.html';
// }

// // Make functions available globally
// window.logout = logout;
// window.toggleEditMode = toggleEditMode;
// window.openChangePasswordModal = openChangePasswordModal;
// window.changeAvatar = changeAvatar;



$(document).ready(function() {
    // Check authentication
    checkAuth();
    
    // Load user profile data
    loadUserProfile();
    
    // Setup event listeners
    setupEventListeners();
});

function checkAuth() {
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (!token || !userData) {
        showMessage('Please login to access your profile', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return false;
    }
    
    try {
        const user = JSON.parse(userData);
        if (!user || !user.id) {
            throw new Error('Invalid user data');
        }
        return true;
    } catch (error) {
        showMessage('Session expired. Please login again.', 'error');
        setTimeout(() => {
            localStorage.clear();
            window.location.href = 'index.html';
        }, 2000);
        return false;
    }
}

function loadUserProfile() {
    const userData = localStorage.getItem('user_data');
    
    if (!userData) {
        showMessage('Unable to load user data', 'error');
        return;
    }
    
    try {
        const user = JSON.parse(userData);
        
        // Update profile header
        $('#profile-username').text(user.username || 'User');
        $('#profile-email').text(user.email || 'No email provided');
        
        // Update profile picture
        if (user.avatar) {
            $('#profile-avatar').attr('src', user.avatar);
        } else {
            // Generate avatar based on username
            const avatarName = encodeURIComponent(user.username || 'User');
            const avatarUrl = `https://ui-avatars.com/api/?name=${avatarName}&background=3A7BD5&color=fff&size=150&bold=true`;
            $('#profile-avatar').attr('src', avatarUrl);
        }
        
        // Update member since date
        const joinDate = user.created_at ? new Date(user.created_at) : new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        $('#member-since').text(joinDate.toLocaleDateString('en-US', options));
        
        // Update account stats
        $('#profile-id').text(user.id || '#');
        
        // Update view mode fields
        $('#view-fullname').text(user.fullname || 'Not set');
        $('#view-phone').text(user.phone || 'Not set');
        $('#view-address').text(user.address || 'Not set');
        $('#view-dob').text(user.dob ? new Date(user.dob).toLocaleDateString('en-US') : 'Not set');
        $('#view-gender').text(user.gender || 'Not set');
        $('#view-bio').text(user.bio || 'No bio provided');
        
        // Fill edit mode fields
        $('#fullname').val(user.fullname || '');
        $('#phone').val(user.phone || '');
        $('#address').val(user.address || '');
        $('#dob').val(user.dob || '');
        $('#bio').val(user.bio || '');
        
        // Set gender radio button
        if (user.gender) {
            $(`input[name="gender"][value="${user.gender}"]`).prop('checked', true);
        }
        
        // Update account created date in activity
        $('#account-created-date').text(joinDate.toLocaleDateString('en-US', options));
        
    } catch (error) {
        console.error('Error loading profile:', error);
        showMessage('Error loading profile data', 'error');
    }
}

function setupEventListeners() {
    // Edit profile form submission
    $('#profileForm').submit(function(e) {
        e.preventDefault();
        updateProfile();
    });
    
    // Change password form submission
    $('#changePasswordForm').submit(function(e) {
        e.preventDefault();
        changePassword();
    });
    
    // Logout button
    $('button[onclick="logout()"]').click(function(e) {
        e.preventDefault();
        logout();
    });
}

function toggleEditMode() {
    const viewMode = $('#view-mode');
    const editMode = $('#edit-mode');
    const editBtn = $('#edit-toggle-btn');
    
    if (viewMode.is(':visible')) {
        // Switch to edit mode
        viewMode.fadeOut(300, function() {
            editMode.fadeIn(300);
        });
        editBtn.html('<i class="fas fa-times me-1"></i> Cancel');
        editBtn.removeClass('btn-light').addClass('btn-danger');
    } else {
        // Switch to view mode
        editMode.fadeOut(300, function() {
            viewMode.fadeIn(300);
        });
        editBtn.html('<i class="fas fa-pen me-1"></i> Edit Mode');
        editBtn.removeClass('btn-danger').addClass('btn-light');
        
        // Reload data to reset any unsaved changes
        loadUserProfile();
    }
}

function updateProfile() {
    const userData = localStorage.getItem('user_data');
    if (!userData) {
        showMessage('Please login again', 'error');
        return;
    }
    
    const user = JSON.parse(userData);
    const token = localStorage.getItem('auth_token');
    
    // Collect form data
    const formData = {
        id: user.id,
        fullname: $('#fullname').val().trim(),
        phone: $('#phone').val().trim(),
        address: $('#address').val().trim(),
        dob: $('#dob').val(),
        gender: $('input[name="gender"]:checked').val() || null,
        bio: $('#bio').val().trim()
    };
    
    // Basic validation
    if (!formData.fullname) {
        showMessage('Full name is required', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = $('#profileForm button[type="submit"]');
    const originalText = submitBtn.html();
    submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Saving...').prop('disabled', true);
    
    // In a real app, you would make an AJAX request here
    // For now, we'll simulate the update
    setTimeout(() => {
        // Simulate API response
        const updatedUser = {
            ...user,
            ...formData,
            updated_at: new Date().toISOString()
        };
        
        // Update local storage
        localStorage.setItem('user_data', JSON.stringify(updatedUser));
        
        // Update UI
        loadUserProfile();
        
        // Switch back to view mode
        toggleEditMode();
        
        showMessage('Profile updated successfully!', 'success');
        
        submitBtn.html(originalText).prop('disabled', false);
    }, 1500);
}

function openChangePasswordModal() {
    // Reset the form
    $('#changePasswordForm')[0].reset();
    $('#password-message').html('');
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('changePasswordModal'));
    modal.show();
}

function changePassword() {
    const currentPassword = $('#currentPassword').val();
    const newPassword = $('#newPassword').val();
    const confirmPassword = $('#confirmPassword').val();
    
    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
        $('#password-message').html('<div class="alert alert-danger">Please fill all fields</div>');
        return;
    }
    
    if (newPassword.length < 6) {
        $('#password-message').html('<div class="alert alert-danger">New password must be at least 6 characters</div>');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        $('#password-message').html('<div class="alert alert-danger">New passwords do not match</div>');
        return;
    }
    
    if (currentPassword === newPassword) {
        $('#password-message').html('<div class="alert alert-danger">New password cannot be the same as current password</div>');
        return;
    }
    
    // Show loading state
    const submitBtn = $('#changePasswordForm button[type="submit"]');
    const originalText = submitBtn.html();
    submitBtn.html('<i class="fas fa-spinner fa-spin"></i> Changing...').prop('disabled', true);
    
    // Simulate password change API call
    setTimeout(() => {
        // In a real app, you would make an AJAX request to php/change-password.php
        
        // Simulate success
        $('#password-message').html('<div class="alert alert-success">Password changed successfully!</div>');
        
        // Close modal after 2 seconds
        setTimeout(() => {
            const modal = bootstrap.Modal.getInstance(document.getElementById('changePasswordModal'));
            modal.hide();
            
            // Reset form
            $('#changePasswordForm')[0].reset();
            $('#password-message').html('');
        }, 2000);
        
        submitBtn.html(originalText).prop('disabled', false);
    }, 1500);
}

function changeAvatar() {
    showMessage('Avatar upload feature would be implemented here', 'success');
}

function logout() {
    // Clear local storage
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    
    showMessage('Logging out...', 'success');
    
    // Redirect to login page
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function showMessage(message, type) {
    const messageContainer = $('#message');
    messageContainer.removeClass('message-success message-error');
    messageContainer.addClass(`message-${type} show`);
    messageContainer.html(`
        <div class="d-flex align-items-center justify-content-between">
            <span>${message}</span>
            <button type="button" class="btn-close" onclick="$(this).closest('.message-container').removeClass('show')"></button>
        </div>
    `);
    
    // Auto-hide success messages
    if (type === 'success') {
        setTimeout(() => {
            messageContainer.removeClass('show');
        }, 5000);
    }
}

// Make functions available globally
window.toggleEditMode = toggleEditMode;
window.openChangePasswordModal = openChangePasswordModal;
window.changeAvatar = changeAvatar;
window.logout = logout;