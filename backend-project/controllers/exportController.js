const { Parser } = require('json2csv');
const Payment = require('../models/Payment');
const ParkingRecord = require('../models/ParkingRecord');
const Car = require('../models/Car');

// Export all payments as CSV
exports.exportPaymentsCsv = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('recordId')
      .lean();
    const fields = [
      { label: 'Payment ID', value: 'displayId' },
      { label: 'Vehicle Plate', value: row => row.recordId?.plateNumber || '' },
      { label: 'Amount Paid', value: 'amountPaid' },
      { label: 'Date & Time', value: row => row.paymentDate?.toISOString() || '' }
    ];
    const json2csv = new Parser({ fields });
    const csv = json2csv.parse(payments);
    res.header('Content-Type', 'text/csv');
    res.attachment('payments.csv');
    return res.send(csv);
  } catch (err) {
    console.error('exportPaymentsCsv error:', err);
    return res.status(500).json({ message: 'Server error exporting CSV' });
  }
};

// Mark a parking record as exited, calculate bill and return printable HTML
exports.exitAndPrintBill = async (req, res) => {
  try {
    const { record_id } = req.params;
    const record = await ParkingRecord.findById(record_id).populate('slotId');
    if (!record) return res.status(404).json({ message: 'Record not found' });
    // Update exit time if not already set
    if (!record.exitTime) {
      record.exitTime = Date.now();
    }
    // Simple bill calculation – assume duration already stored in minutes
    const durationHours = Math.ceil(record.duration / 60);
    const ratePerHour = 3000; // example rate
    const total = durationHours * ratePerHour;
    // Save updated record
    await record.save();
    // Render a minimal printable HTML page
    const html = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Parking Bill</title>
        <style>
          body {font-family: Arial, sans-serif; background:#020617; color:#e0f0ff; padding:2rem;}
          .container {max-width:600px; margin:auto; border:1px solid #334455; padding:1.5rem;}
          h1 {color:#00cfff;}
          .row {margin:0.5rem 0;}
          .label {font-weight:bold;}
        </style>
      </head>
      <body>
        <div class=\"container\">
          <h1>Parking Bill</h1>
          <div class=\"row\"><span class=\"label\">Vehicle:</span> ${record.plateNumber}</div>
          <div class=\"row\"><span class=\"label\">Entry:</span> ${new Date(record.entryTime).toLocaleString()}</div>
          <div class=\"row\"><span class=\"label\">Exit:</span> ${new Date(record.exitTime).toLocaleString()}</div>
          <div class=\"row\"><span class=\"label\">Duration (h):</span> ${durationHours}</div>
          <div class=\"row\"><span class=\"label\">Amount Due (RWF):</span> ${total}</div>
        </div>
      </body>
      </html>
    `;
    res.set('Content-Type', 'text/html');
    return res.send(html);
  } catch (err) {
    console.error('exitAndPrintBill error:', err);
    return res.status(500).json({ message: 'Server error generating bill' });
  }
};
