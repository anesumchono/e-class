<?php
// Student submission upload - accepts multiple formats

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

if (!isset($_FILES['file'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded']);
    exit();
}

$file = $_FILES['file'];

// Check for upload errors
if ($file['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['error' => 'File upload error']);
    exit();
}

// Accept multiple file types for submissions
$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png', 'zip'];

if (!in_array($extension, $allowedExtensions)) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Invalid file type. Allowed: PDF, DOC, DOCX, TXT, JPG, PNG, ZIP',
        'extension' => $extension
    ]);
    exit();
}

// Check file size (max 50MB)
$maxSize = 50 * 1024 * 1024;
if ($file['size'] > $maxSize) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Maximum size is 50MB']);
    exit();
}

// Create submissions directory
$uploadsDir = __DIR__ . '/uploads/submissions';
if (!is_dir($uploadsDir)) {
    mkdir($uploadsDir, 0755, true);
}

// Generate unique filename
$originalName = pathinfo($file['name'], PATHINFO_FILENAME);
$safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $originalName);
$uniqueName = $safeName . '_' . time() . '.' . $extension;
$targetPath = $uploadsDir . '/' . $uniqueName;

// Move uploaded file
if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save file']);
    exit();
}

// Success
echo json_encode([
    'success' => true,
    'file_path' => $uniqueName,
    'original_name' => $file['name'],
    'size' => $file['size'],
    'type' => $extension
]);
