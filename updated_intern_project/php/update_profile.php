<?php
require_once 'config.php';

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Simple token validation
function validateToken() {
    $headers = getallheaders();
    $auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    
    if (strpos($auth_header, 'Bearer ') !== 0) {
        return false;
    }
    
    $token = substr($auth_header, 7);
    $decoded = base64_decode($token);
    $parts = explode(':', $decoded);
    
    if (count($parts) >= 2) {
        return [
            'user_id' => $parts[0],
            'username' => $parts[1]
        ];
    }
    
    return false;
}

// Handle POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

// Validate token
$token_data = validateToken();

if (!$token_data) {
    echo json_encode([
        'success' => false,
        'message' => 'Authentication required'
    ]);
    exit;
}

$user_id = $token_data['user_id'];

// Create database connection
$conn = getDBConnection();

// Check if user exists
$check_sql = "SELECT id, password FROM users WHERE id = ?";
$check_stmt = $conn->prepare($check_sql);
$check_stmt->bind_param("i", $user_id);
$check_stmt->execute();
$check_result = $check_stmt->get_result();

if ($check_result->num_rows !== 1) {
    $check_stmt->close();
    $conn->close();
    echo json_encode(['success' => false, 'message' => 'User not found']);
    exit;
}

$user = $check_result->fetch_assoc();
$check_stmt->close();

// Handle different actions
if (isset($_POST['action']) && $_POST['action'] === 'change_password') {
    // Change password
    $current_password = $_POST['current_password'] ?? '';
    $new_password = $_POST['new_password'] ?? '';
    
    if (empty($current_password) || empty($new_password)) {
        echo json_encode(['success' => false, 'message' => 'All password fields are required']);
        exit;
    }
    
    if (strlen($new_password) < 6) {
        echo json_encode(['success' => false, 'message' => 'New password must be at least 6 characters']);
        exit;
    }
    
    // Verify current password
    if (!password_verify($current_password, $user['password'])) {
        echo json_encode(['success' => false, 'message' => 'Current password is incorrect']);
        exit;
    }
    
    // Hash new password
    $hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
    
    // Update password
    $update_sql = "UPDATE users SET password = ?, updated_at = NOW() WHERE id = ?";
    $update_stmt = $conn->prepare($update_sql);
    $update_stmt->bind_param("si", $hashed_password, $user_id);
    
    if ($update_stmt->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Password changed successfully'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Failed to change password: ' . $conn->error
        ]);
    }
    
    $update_stmt->close();
} else {
    // Update profile information
    $fullname = isset($_POST['fullname']) ? trim($_POST['fullname']) : null;
    $phone = isset($_POST['phone']) ? trim($_POST['phone']) : null;
    $address = isset($_POST['address']) ? trim($_POST['address']) : null;
    $dob = isset($_POST['dob']) ? $_POST['dob'] : null;
    $gender = isset($_POST['gender']) ? trim($_POST['gender']) : null;
    $bio = isset($_POST['bio']) ? trim($_POST['bio']) : null;
    
    // Validate bio length
    if ($bio && strlen($bio) > 500) {
        echo json_encode(['success' => false, 'message' => 'Bio cannot exceed 500 characters']);
        exit;
    }
    
    // Prepare update statement
    $fields = [];
    $types = '';
    $values = [];
    
    if ($fullname !== null) {
        $fields[] = "fullname = ?";
        $types .= "s";
        $values[] = $fullname;
    }
    
    if ($phone !== null) {
        $fields[] = "phone = ?";
        $types .= "s";
        $values[] = $phone;
    }
    
    if ($address !== null) {
        $fields[] = "address = ?";
        $types .= "s";
        $values[] = $address;
    }
    
    if ($dob !== null) {
        $fields[] = "dob = ?";
        $types .= "s";
        $values[] = $dob;
    }
    
    if ($gender !== null) {
        $fields[] = "gender = ?";
        $types .= "s";
        $values[] = $gender;
    }
    
    if ($bio !== null) {
        $fields[] = "bio = ?";
        $types .= "s";
        $values[] = $bio;
    }
    
    // Add user_id to values
    $types .= "i";
    $values[] = $user_id;
    
    if (count($fields) > 0) {
        $sql = "UPDATE users SET " . implode(", ", $fields) . ", updated_at = NOW() WHERE id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param($types, ...$values);
        
        if ($stmt->execute()) {
            echo json_encode([
                'success' => true,
                'message' => 'Profile updated successfully'
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Failed to update profile: ' . $conn->error
            ]);
        }
        
        $stmt->close();
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'No fields to update'
        ]);
    }
}

$conn->close();
?>