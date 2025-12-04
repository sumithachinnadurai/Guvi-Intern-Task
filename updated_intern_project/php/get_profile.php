<?php
require_once 'config.php';

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Simple token validation (in production, use JWT or sessions)
function validateToken() {
    $headers = getallheaders();
    $auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    
    if (strpos($auth_header, 'Bearer ') !== 0) {
        return false;
    }
    
    $token = substr($auth_header, 7);
    // Decode token (simple base64 in this example)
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

// Get user profile
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // Validate token
    $token_data = validateToken();
    
    if (!$token_data) {
        echo json_encode([
            'success' => false,
            'message' => 'Authentication required',
            'redirect' => true
        ]);
        exit;
    }
    
    $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : $token_data['user_id'];
    
    // Create database connection
    $conn = getDBConnection();
    
    // Get user profile with all fields
    $sql = "SELECT id, username, email, fullname, phone, address, dob, gender, bio, 
                   DATE_FORMAT(created_at, '%Y-%m-%d') as created_at 
            FROM users WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 1) {
        $profile = $result->fetch_assoc();
        
        // Sanitize output
        foreach ($profile as $key => $value) {
            $profile[$key] = htmlspecialchars($value ?? '', ENT_QUOTES, 'UTF-8');
        }
        
        echo json_encode([
            'success' => true,
            'profile' => $profile
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'User not found'
        ]);
    }
    
    $stmt->close();
    $conn->close();
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
}
?>