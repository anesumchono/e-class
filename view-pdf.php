<?php
// Simple PDF viewer with disabled download toolbar
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Pragma: no-cache');

$file = $_GET['file'] ?? null;
$title = $_GET['title'] ?? 'Assignment';

if (!$file) {
    die('File parameter required');
}

// Security: Only allow files from uploads/assignments directory
if (strpos($file, 'uploads/assignments/') !== 0) {
    die('Invalid file path');
}

$filePath = __DIR__ . '/' . $file;

if (!file_exists($filePath)) {
    die('File not found');
}

// Serve HTML page with embedded PDF viewer
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($title); ?> - View Only</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: #f5f5f5;
        }
        .header {
            background: #1e293b;
            color: white;
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .header h1 {
            font-size: 1.25rem;
            font-weight: 600;
        }
        .badge {
            background: #f59e0b;
            color: white;
            padding: 0.25rem 0.75rem;
            border-radius: 0.375rem;
            font-size: 0.875rem;
            font-weight: 500;
        }
        .viewer-container {
            width: 100%;
            height: calc(100vh - 60px);
            background: white;
        }
        iframe {
            width: 100%;
            height: 100%;
            border: none;
        }
        .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 4rem;
            color: rgba(0, 0, 0, 0.05);
            pointer-events: none;
            z-index: 1;
            white-space: nowrap;
            user-select: none;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1><?php echo htmlspecialchars($title); ?></h1>
        <span class="badge">VIEW ONLY</span>
    </div>
    <div class="watermark">VIEW ONLY - DO NOT DISTRIBUTE</div>
    <div class="viewer-container">
        <iframe 
            src="<?php echo htmlspecialchars($file); ?>#toolbar=0&navpanes=0&scrollbar=1&view=FitH" 
            type="application/pdf"
            oncontextmenu="return false;"
        ></iframe>
    </div>
    <script>
        // Disable right-click
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
        
        // Disable common keyboard shortcuts for saving/printing
        document.addEventListener('keydown', function(e) {
            // Ctrl+S, Ctrl+P
            if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'p')) {
                e.preventDefault();
                return false;
            }
        });
    </script>
</body>
</html>
