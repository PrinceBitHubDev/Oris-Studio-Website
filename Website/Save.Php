<?php
// Offline storage: saves every enquiry to an Excel-ready CSV file in this folder
$file = __DIR__ . "/enquiries.csv";
$isNew = !file_exists($file);

$name        = $_POST['name']         ?? '';
$email       = $_POST['email']        ?? '';
$phone       = $_POST['phone']        ?? '';
$enquiryType = $_POST['enquiry_type'] ?? '';
$message     = $_POST['message']      ?? '';
$date        = date("Y-m-d H:i:s");

$fp = fopen($file, "a");
if ($isNew) {
    fputcsv($fp, ["Date", "Customer Name", "Email Address", "Phone Number", "Product / Service Enquiry", "How Can We Help"]);
}
fputcsv($fp, [$date, $name, $email, $phone, $enquiryType, $message]);
fclose($fp);

echo "Success! Your enquiry has been saved.";
?>
