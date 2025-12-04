<?php
session_start();
session_destroy();

// Clear any cookies if set
setcookie('auth_token', '', time() - 3600, '/');

echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
?>