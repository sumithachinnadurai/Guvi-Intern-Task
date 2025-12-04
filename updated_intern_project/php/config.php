<?php
// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root'); // Change if needed
define('DB_PASS', ''); // Change if you have a password
define('DB_NAME', 'auth_system');

// Create database connection
function getDBConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    // Check connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    
    return $conn;
}

// Token validation function
function validateRequest() {
    $headers = getallheaders();
    $auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    
    if (strpos($auth_header, 'Bearer ') !== 0) {
        return ['valid' => false, 'message' => 'Invalid authorization header'];
    }
    
    $token = substr($auth_header, 7);
    
    try {
        $decoded = base64_decode($token);
        $parts = explode(':', $decoded);
        
        if (count($parts) >= 2) {
            return [
                'valid' => true,
                'user_id' => $parts[0],
                'username' => $parts[1]
            ];
        }
    } catch (Exception $e) {
        return ['valid' => false, 'message' => 'Invalid token format'];
    }
    
    return ['valid' => false, 'message' => 'Invalid token'];
}

// Set content type to JSON for all responses
header('Content-Type: application/json');

// Handle CORS if needed
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
?>