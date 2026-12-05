<?php
/**
 * Hostinger-ready lead handler using built-in PHP mail()
 * Pure PHP (no external libraries), IST timezone, clean HTML email format.
 */

date_default_timezone_set('Asia/Kolkata');
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed']);
    exit;
}

// TODO: Replace with your real email address & domain sender on Hostinger
$toEmail   = 'leads@example.com';
$fromEmail = 'noreply@saiworldonenerul.com';

$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    $data = $_POST;
}

$project  = isset($data['project']) && trim($data['project']) !== '' ? trim(strip_tags($data['project'])) : 'Sai World One, Nerul';
$name     = isset($data['name']) ? trim(strip_tags($data['name'])) : '';
$phone    = isset($data['phone']) ? trim(strip_tags($data['phone'])) : '';
$interest = isset($data['interest']) ? trim(strip_tags($data['interest'])) : 'General Enquiry';
$source   = isset($data['source']) ? trim(strip_tags($data['source'])) : 'Website Form';

if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Name and mobile number are required.']);
    exit;
}

$safeProject  = htmlspecialchars($project, ENT_QUOTES, 'UTF-8');
$safeName     = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safePhone    = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$safeInterest = htmlspecialchars($interest, ENT_QUOTES, 'UTF-8');
$safeSource   = htmlspecialchars($source, ENT_QUOTES, 'UTF-8');
$istTime      = date('d M Y, h:i A') . ' IST';
$ipAddress    = htmlspecialchars($_SERVER['REMOTE_ADDR'] ?? 'N/A', ENT_QUOTES, 'UTF-8');
$telHref      = preg_replace('/[^0-9+]/', '', $phone);

$subject = "New Lead: {$name} ({$source}) - Sai World One Nerul";

$body = '
<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#F8F6F1;font-family:Arial,Helvetica,sans-serif;color:#171A21;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E4DDD0;border-radius:12px;overflow:hidden;">
    <tr>
      <td style="background:#171A21;padding:22px 26px;">
        <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#DFC08A;font-weight:bold;">Sai World One &bull; Nerul East</p>
        <h2 style="margin:6px 0 0;font-size:22px;color:#FFFFFF;font-weight:600;">New Lead Notification</h2>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 26px;">
        <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;width:36%;">Project Name</td>
            <td style="font-weight:bold;color:#171A21;">' . $safeProject . '</td>
          </tr>
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;">Lead Source</td>
            <td style="font-weight:bold;color:#9A763B;">' . $safeSource . '</td>
          </tr>
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;">Client Name</td>
            <td style="font-weight:bold;color:#171A21;">' . $safeName . '</td>
          </tr>
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;">Mobile Number</td>
            <td style="font-weight:bold;"><a href="tel:' . $telHref . '" style="color:#171A21;text-decoration:none;">' . $safePhone . '</a></td>
          </tr>
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;">Interested In</td>
            <td style="color:#171A21;">' . $safeInterest . '</td>
          </tr>
          <tr style="border-bottom:1px solid #EFECE4;">
            <td style="color:#6B7280;">Time (IST)</td>
            <td style="color:#171A21;">' . $istTime . '</td>
          </tr>
          <tr>
            <td style="color:#6B7280;">IP Address</td>
            <td style="color:#6B7280;font-size:12px;">' . $ipAddress . '</td>
          </tr>
        </table>
        <div style="margin-top:22px;text-align:center;">
          <a href="tel:' . $telHref . '" style="display:inline-block;padding:11px 24px;background:#9A763B;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:bold;">Call ' . $safeName . ' Now</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="background:#F1ECE2;padding:12px 26px;font-size:11px;color:#6B7280;text-align:center;">
        Sent from Sai World One, Nerul Landing Page
      </td>
    </tr>
  </table>
</body>
</html>';

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: Sai World One <{$fromEmail}>\r\n";

$sent = @mail($toEmail, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['ok' => true, 'message' => 'Lead sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Could not send email. Please check Hostinger mail() settings.']);
}
