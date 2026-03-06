<?php
// Copy of index.php with cache busting
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');

// Include the main API file
require_once __DIR__ . '/index.php';
