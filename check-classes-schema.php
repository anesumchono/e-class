<?php
$pdo = new PDO('mysql:host=127.0.0.1;dbname=e_classroom_db', 'root', '');
$stmt = $pdo->query('SHOW CREATE TABLE classes');
$result = $stmt->fetch(PDO::FETCH_ASSOC);
echo $result['Create Table'];
