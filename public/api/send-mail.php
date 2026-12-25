<?php
/**
 * Hostinger Shared/Cloud Hosting Native PHP Mail Endpoint
 * Automatically used as a fallback if VITE_WEB3FORMS_ACCESS_KEY or VITE_FORMSPREE_ENDPOINT is not configured.
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: https://kritintech.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data || !is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid JSON payload']);
    exit;
}

$to = 'sales@kritintech.com';
$subject = isset($data['subject']) ? strip_tags($data['subject']) : 'New Lead Submission from KritinTech.com';
$replyTo = isset($data['email']) && filter_var($data['email'], FILTER_VALIDATE_EMAIL)
    ? $data['email']
    : 'noreply@kritintech.com';

$lines = [];
$lines[] = "New website submission received on KritinTech.com:";
$lines[] = "--------------------------------------------------";
foreach ($data as $key => $value) {
    if ($key === 'csrf_token' || $key === 'access_key') continue;
    $cleanKey = ucfirst(str_replace(['_', '-'], ' ', strip_tags((string)$key)));
    $cleanVal = is_array($value) ? implode(', ', array_map('strip_tags', $value)) : strip_tags((string)$value);
    $lines[] = "{$cleanKey}: {$cleanVal}";
}
$lines[] = "--------------------------------------------------";
$lines[] = "Timestamp (UTC): " . gmdate('Y-m-d H:i:s');
$lines[] = "IP Address: " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

$body = implode("\r\n", $lines);

$headers = [
    'From: Kritin Tech Website <noreply@kritintech.com>',
    'Reply-To: ' . $replyTo,
    'X-Mailer: KritinTech-Hostinger-Mailer/2.0',
    'Content-Type: text/plain; charset=UTF-8'
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Notification email sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mail transport unavailable on this host']);
}
