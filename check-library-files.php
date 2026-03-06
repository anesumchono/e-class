<?php
// Check library files and their paths

$host = '127.0.0.1';
$dbname = 'e_classroom_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<!DOCTYPE html><html><head><title>Library Files Check</title>";
    echo "<style>
        body { font-family: Arial; padding: 20px; }
        table { border-collapse: collapse; width: 100%; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background: #f0f0f0; font-weight: bold; }
        .success { color: green; }
        .error { color: red; }
        .warning { color: orange; }
    </style>";
    echo "</head><body>";
    
    echo "<h1>Library Files Diagnostic</h1>";
    
    // Get all library resources
    $stmt = $pdo->query("SELECT * FROM library_resources ORDER BY created_at DESC");
    $resources = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($resources)) {
        echo "<p class='warning'>No library resources found in database.</p>";
        echo "<p>Please upload some resources from the Librarian dashboard first.</p>";
    } else {
        echo "<h2>Library Resources in Database:</h2>";
        echo "<table>";
        echo "<tr><th>ID</th><th>Title</th><th>File Path</th><th>URL</th><th>File Exists?</th><th>Full Path</th></tr>";
        
        foreach ($resources as $resource) {
            $filePath = $resource['file_path'];
            $url = $resource['url'];
            
            // Check if file exists
            $fileExists = false;
            $fullPath = '';
            
            if ($filePath) {
                // Check in uploads directory
                $fullPath = __DIR__ . '/uploads/' . $filePath;
                $fileExists = file_exists($fullPath);
                
                echo "<tr>";
                echo "<td>{$resource['id']}</td>";
                echo "<td>{$resource['title']}</td>";
                echo "<td>" . ($filePath ?: '<span class="error">NULL</span>') . "</td>";
                echo "<td>" . ($url ?: '-') . "</td>";
                
                if ($fileExists) {
                    echo "<td class='success'>✓ YES</td>";
                    echo "<td class='success'>{$fullPath}</td>";
                } else {
                    echo "<td class='error'>✗ NO</td>";
                    echo "<td class='error'>{$fullPath}</td>";
                }
                echo "</tr>";
            } else if ($url) {
                echo "<tr>";
                echo "<td>{$resource['id']}</td>";
                echo "<td>{$resource['title']}</td>";
                echo "<td>-</td>";
                echo "<td>{$url}</td>";
                echo "<td>External URL</td>";
                echo "<td>-</td>";
                echo "</tr>";
            } else {
                echo "<tr>";
                echo "<td>{$resource['id']}</td>";
                echo "<td>{$resource['title']}</td>";
                echo "<td class='error'>NULL</td>";
                echo "<td class='error'>NULL</td>";
                echo "<td class='error'>No file or URL</td>";
                echo "<td>-</td>";
                echo "</tr>";
            }
        }
        echo "</table>";
    }
    
    // Check uploads directory
    echo "<h2>Uploads Directory Check:</h2>";
    $uploadsDir = __DIR__ . '/uploads';
    
    if (!is_dir($uploadsDir)) {
        echo "<p class='error'>✗ Uploads directory does NOT exist: {$uploadsDir}</p>";
        echo "<p><strong>Solution:</strong> Create the uploads directory:</p>";
        echo "<pre>mkdir " . __DIR__ . "/uploads</pre>";
    } else {
        echo "<p class='success'>✓ Uploads directory exists: {$uploadsDir}</p>";
        
        // List files in uploads directory
        $files = scandir($uploadsDir);
        $files = array_diff($files, array('.', '..'));
        
        if (empty($files)) {
            echo "<p class='warning'>⚠ Uploads directory is EMPTY</p>";
            echo "<p>No files have been uploaded yet.</p>";
        } else {
            echo "<h3>Files in uploads directory:</h3>";
            echo "<ul>";
            foreach ($files as $file) {
                $filePath = $uploadsDir . '/' . $file;
                $fileSize = filesize($filePath);
                $fileSizeKB = round($fileSize / 1024, 2);
                echo "<li><strong>{$file}</strong> - {$fileSizeKB} KB</li>";
            }
            echo "</ul>";
        }
    }
    
    // Check permissions
    echo "<h2>Directory Permissions:</h2>";
    if (is_dir($uploadsDir)) {
        $perms = fileperms($uploadsDir);
        $permsOctal = substr(sprintf('%o', $perms), -4);
        
        if (is_writable($uploadsDir)) {
            echo "<p class='success'>✓ Uploads directory is writable (Permissions: {$permsOctal})</p>";
        } else {
            echo "<p class='error'>✗ Uploads directory is NOT writable (Permissions: {$permsOctal})</p>";
            echo "<p><strong>Solution:</strong> Make directory writable:</p>";
            echo "<pre>chmod 755 " . __DIR__ . "/uploads</pre>";
        }
    }
    
    // Show correct download URL format
    echo "<h2>Correct Download URL Format:</h2>";
    echo "<p>Files should be accessible at:</p>";
    echo "<pre>http://localhost/e-classroom/uploads/[filename]</pre>";
    echo "<p>Example:</p>";
    echo "<pre>http://localhost/e-classroom/uploads/document.pdf</pre>";
    
    // Test a sample file if exists
    if (!empty($resources)) {
        $sampleResource = $resources[0];
        if ($sampleResource['file_path']) {
            $testUrl = "http://localhost/e-classroom/uploads/" . $sampleResource['file_path'];
            echo "<h2>Test Download URL:</h2>";
            echo "<p>Try accessing this URL directly in your browser:</p>";
            echo "<p><a href='{$testUrl}' target='_blank'>{$testUrl}</a></p>";
        }
    }
    
    echo "</body></html>";
    
} catch (PDOException $e) {
    echo "<p style='color:red;'>Database Error: " . $e->getMessage() . "</p>";
}
?>
