<?php
// Check and disable OPcache

echo "=== PHP OPcache Status ===\n\n";

if (function_exists('opcache_get_status')) {
    $status = opcache_get_status();
    
    if ($status === false) {
        echo "✓ OPcache is DISABLED\n";
    } else {
        echo "⚠ OPcache is ENABLED\n";
        echo "Memory used: " . number_format($status['memory_usage']['used_memory'] / 1024 / 1024, 2) . " MB\n";
        echo "Cached scripts: " . $status['opcache_statistics']['num_cached_scripts'] . "\n";
        echo "Hits: " . $status['opcache_statistics']['hits'] . "\n";
        echo "Misses: " . $status['opcache_statistics']['misses'] . "\n\n";
        
        echo "Attempting to reset OPcache...\n";
        if (opcache_reset()) {
            echo "✓ OPcache has been reset!\n";
        } else {
            echo "✗ Failed to reset OPcache\n";
        }
    }
} else {
    echo "✓ OPcache is not installed\n";
}

echo "\n=== PHP Configuration File ===\n";
echo "php.ini location: " . php_ini_loaded_file() . "\n\n";

echo "To permanently disable OPcache:\n";
echo "1. Open: " . php_ini_loaded_file() . "\n";
echo "2. Find: opcache.enable=1\n";
echo "3. Change to: opcache.enable=0\n";
echo "4. Restart Apache\n";
