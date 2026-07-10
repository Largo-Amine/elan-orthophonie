<?php
// receives the booking form, checks it, and emails it to the practice

header('Content-Type: application/json; charset=utf-8');

// only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// configuration
$TO_EMAIL = 'contact@elan-ortho.ma';        // <-- change to the real address
$SUBJECT  = 'New booking request';

// collect & clean input
function clean($value) {
    return trim(strip_tags($value ?? ''));
}

$name    = clean($_POST['name']    ?? '');
$email   = clean($_POST['email']   ?? '');
$phone   = clean($_POST['phone']   ?? '');
$service = clean($_POST['service'] ?? '');
$date    = clean($_POST['date']    ?? '');
$message = clean($_POST['message'] ?? '');

// validate
$errors = [];
if ($name === '')                                     $errors[] = 'name';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))       $errors[] = 'email';
if ($phone === '')                                    $errors[] = 'phone';

if ($errors) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Invalid fields', 'fields' => $errors]);
    exit;
}

// build the message
$body  = "New booking request from the website:\n\n";
$body .= "Name:    {$name}\n";
$body .= "Email:   {$email}\n";
$body .= "Phone:   {$phone}\n";
$body .= "Service: {$service}\n";
$body .= "Date:    {$date}\n\n";
$body .= "Message:\n{$message}\n";

$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$headers  = "From: Website <no-reply@{$host}>\r\n";
$headers .= "Reply-To: {$name} <{$email}>\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// send
$sent = @mail($TO_EMAIL, "{$SUBJECT}, {$name}", $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail could not be sent']);
}
