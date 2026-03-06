<?php
// File upload handler for library resources

// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

// CORS headers - allow all origins for testing
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, Accept');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

header('Content-Type: application/json');

// Only POST allowed
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Check file uploaded
if (!isset($_FILES['file'])) {
    http_response_code(400);
    echo json_encode(['error' => 'No file uploaded', 'debug' => $_FILES]);
    exit();
}

$file = $_FILES['file'];

// Check upload errors
if ($file['error'] !== UPLOAD_ERR_OK) {
    $errors = [
        UPLOAD_ERR_INI_SIZE => 'File too large (php.ini limit)',
        UPLOAD_ERR_FORM_SIZE => 'File too large (form limit)',
        UPLOAD_ERR_PARTIAL => 'File partially uploaded',
        UPLOAD_ERR_NO_FILE => 'No file uploaded',
        UPLOAD_ERR_NO_TMP_DIR => 'No temp directory',
        UPLOAD_ERR_CANT_WRITE => 'Cannot write to disk',
        UPLOAD_ERR_EXTENSION => 'PHP extension stopped upload',
    ];
    
    http_response_code(400);
    echo json_encode([
        'error' => $errors[$file['error']] ?? 'Unknown error',
        'error_code' => $file['error']
    ]);
    exit();
}

// Validate file type
$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$allowed = ['pdf', 'doc', 'docx', 'txt', 'epub'];

if (!in_array($extension, $allowed)) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Invalid file type. Allowed: PDF, DOC, DOCX, TXT, EPUB',
        'extension' => $extension
    ]);
    exit();
}

// Check file size (50MB max)
$maxSize = 50 * 1024 * 1024;
if ($file['size'] > $maxSize) {
    http_response_code(400);
    echo json_encode(['error' => 'File too large. Max 50MB']);
    exit();
}

// Create uploads directory
$uploadsDir = __DIR__ . '/uploads';
if (!is_dir($uploadsDir)) {
    if (!mkdir($uploadsDir, 0755, true)) {
        http_response_code(500);
        echo json_encode(['error' => 'Cannot create uploads directory']);
        exit();
    }
}

// Generate unique filename
$originalName = pathinfo($file['name'], PATHINFO_FILENAME);
$safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $originalName);
$uniqueName = $safeName . '_' . time() . '.' . $extension;
$targetPath = $uploadsDir . '/' . $uniqueName;

// Move uploaded file
if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to save file',
        'tmp' => $file['tmp_name'],
        'target' => $targetPath
    ]);
    exit();
}

// Success
echo json_encode([
    'success' => true,
    'file_path' => $uniqueName,
    'original_name' => $file['name'],
    'size' => $file['size']
]);
