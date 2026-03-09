<?php
// Assignment file upload - PDF only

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

// ONLY accept PDF files
$extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
$mimeType = mime_content_type($file['tmp_name']);

if ($extension !== 'pdf' || $mimeType !== 'application/pdf') {
    http_response_code(400);
    echo json_encode([
        'error' => 'Only PDF files are allowed for assignments',
        'detected_type' => $mimeType,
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

// Create assignments directory
$uploadsDir = __DIR__ . '/uploads/assignments';
if (!is_dir($uploadsDir)) {
    mkdir($uploadsDir, 0755, true);
}

// Generate unique filename
$originalName = pathinfo($file['name'], PATHINFO_FILENAME);
$safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', $originalName);
$uniqueName = $safeName . '_' . time() . '.pdf';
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
    'type' => 'pdf'
]);
