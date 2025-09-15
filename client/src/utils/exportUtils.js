import { formatDate } from "./index";

// Helper function to format numbers with comma as decimal separator
const formatNumberWithComma = (value) => {
  if (!value && value !== 0) return "0";
  const num = Number(value);
  if (isNaN(num)) return "0";
  return num.toString().replace(".", ",");
};

export const prepareExportData = (data) => {
  if (!data) return { rows: [], metadata: {} };

  const metadata = {
    title: "Summary Report",
    generatedOn: new Date().toLocaleDateString(),
    dateRange: {
      startDate: data.dateRange?.startDate
        ? new Date(data.dateRange.startDate).toLocaleDateString()
        : "N/A",
      endDate: data.dateRange?.endDate
        ? new Date(data.dateRange.endDate).toLocaleDateString()
        : "N/A",
    },
  };

  // Format statistics
  const stats = [
    { label: "Total Registered Participants", value: data.contactsCount || 0 },
    { label: "On Batch Participants", value: data.onCourseCount || 0 },
    { label: "Graduated Participants", value: data.graduatedCount || 0 },
    { label: "On Treatment Participants", value: data.onTreatmentCount || 0 },
  ];

  // Format financial summary with comma decimal separator
  const financial = [
    {
      label: "Total Subsidy",
      value: formatNumberWithComma(data.totalSubsidy || 0),
    },
    {
      label: "Amount Paid",
      value: formatNumberWithComma(data.amountPaid || 0),
    },
    {
      label: "Total Balance",
      value: formatNumberWithComma(data.totalBalance || 0),
    },
  ];

  // Format outstanding balances with comma decimal separator
  const outstandingBalances =
    data.amountDue?.map((item) => ({
      name: item.name,
      amountDue: formatNumberWithComma(item.amountDue),
      amountPaid: formatNumberWithComma(item.amountPaid),
      balance: formatNumberWithComma(item.balance),
      lastPaymentDate: formatDate(item.lastPaymentDate),
    })) || [];

  return {
    metadata,
    stats,
    financial,
    outstandingBalances,
  };
};

export const dataToExcelHTML = (preparedData) => {
  const { metadata, stats, financial, outstandingBalances } = preparedData;

  // Create HTML beginning
  let html = `
    <html>
    <head>
      <meta http-equiv="content-type" content="text/html; charset=utf-8">
      <style>
        table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        h2 { margin-top: 20px; margin-bottom: 10px; color: #333; }
      </style>
    </head>
    <body>
      <h1>${metadata.title}</h1>
      <p><strong>Generated On:</strong> ${metadata.generatedOn}</p>
      
      <h2>Report Period</h2>
      <table>
        <tr><td><strong>Start Date</strong></td><td>${metadata.dateRange.startDate}</td></tr>
        <tr><td><strong>End Date</strong></td><td>${metadata.dateRange.endDate}</td></tr>
      </table>
      
      <h2>Statistics</h2>
      <table>
  `;

  // Add statistics
  stats.forEach((stat) => {
    html += `<tr><td><strong>${stat.label}</strong></td><td>${stat.value}</td></tr>`;
  });

  // Add financial summary
  html += `
      </table>
      
      <h2>Financial Summary</h2>
      <table>
  `;

  financial.forEach((item) => {
    html += `<tr><td><strong>${item.label}</strong></td><td>${item.value}</td></tr>`;
  });

  // Add outstanding balances
  html += `
      </table>
      
      <h2>Outstanding Balances</h2>
      <table>
        <tr>
          <th>Name</th>
          <th>Amount Due</th>
          <th>Amount Paid</th>
          <th>Balance</th>
          <th>Last Payment Date</th>
        </tr>
  `;

  outstandingBalances.forEach((item) => {
    html += `
      <tr>
        <td>${item.name}</td>
        <td>${item.amountDue}</td>
        <td>${item.amountPaid}</td>
        <td>${item.balance}</td>
        <td>${item.lastPaymentDate}</td>
      </tr>
    `;
  });

  // Finish HTML
  html += `
      </table>
    </body>
    </html>
  `;

  return html;
};

export const exportToExcel = (data) => {
  if (!data) return;

  try {
    const preparedData = prepareExportData(data);
    const htmlContent = dataToExcelHTML(preparedData);

    // Create Excel-openable HTML file
    const blob = new Blob([htmlContent], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `summary-report-${
      new Date().toISOString().split("T")[0]
    }.xls`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error("Error generating Excel:", error);
    return false;
  }
};

export const dataToCSV = (preparedData) => {
  const { metadata, stats, financial, outstandingBalances } = preparedData;

  // Helper function to escape CSV fields
  const escapeField = (field) => {
    if (field === null || field === undefined) return "";
    const str = String(field);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  // Helper function to create a CSV row
  const createRow = (...fields) => fields.map(escapeField).join(",") + "\r\n";

  // Build the CSV content
  let csv = "";

  // Title and date
  csv += createRow(metadata.title, "");
  csv += createRow("Generated On", metadata.generatedOn);
  csv += createRow("");

  // Date range
  csv += createRow("Report Period", "");
  csv += createRow("Start Date", metadata.dateRange.startDate);
  csv += createRow("End Date", metadata.dateRange.endDate);
  csv += createRow("");

  // Statistics
  csv += createRow("Statistics", "");
  stats.forEach((stat) => {
    csv += createRow(stat.label, stat.value);
  });
  csv += createRow("");

  // Financial summary
  csv += createRow("Financial Summary", "");
  financial.forEach((item) => {
    csv += createRow(item.label, item.value);
  });
  csv += createRow("");

  // Outstanding balances
  csv += createRow("Outstanding Balances", "", "", "", "");
  csv += createRow(
    "Name",
    "Amount Due",
    "Amount Paid",
    "Balance",
    "Last Payment Date"
  );
  outstandingBalances.forEach((item) => {
    csv += createRow(
      item.name,
      item.amountDue,
      item.amountPaid,
      item.balance,
      item.lastPaymentDate
    );
  });

  return csv;
};

export const exportToCSV = (data) => {
  if (!data) return;

  try {
    const preparedData = prepareExportData(data);
    const csvContent = dataToCSV(preparedData);

    // Create CSV file for download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `summary-report-${
      new Date().toISOString().split("T")[0]
    }.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error("Error generating CSV:", error);
    return false;
  }
};

export const preparePaymentData = (payments) => {
  if (!payments?.length) return null;

  return {
    title: "Payments Report",
    generatedOn: new Date().toLocaleString(),
    payments: payments.map((payment) => ({
      receiptNumber: payment.receipt_number,
      receiptDate: payment.payment_date,
      receivedFrom: payment.received_from,
      paymentType:
        payment.payment_type.charAt(0).toUpperCase() +
        payment.payment_type.slice(1),
      description: payment.description,
      amount: formatNumberWithComma(payment.received_amount),
      paymentRef: payment.payment_ref,
      cardNumber: payment.cardno,
      receivedDate: payment.received_date,
    })),
  };
};

export const generatePaymentsExcelHTML = (data) => {
  if (!data) return "";

  return `
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          table { border-collapse: collapse; width: 100%; }
          th, td { border: 1px solid #ddd; padding: 8px; }
          th { background-color: #f2f2f2; font-weight: bold; }
        </style>
      </head>
      <body>
        <h2>${data.title}</h2>
        <p><strong>Generated:</strong> ${data.generatedOn}</p>
        
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Receipt #</th>
              <th>Date</th>
              <th>Received From</th>
              <th>Type</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Reference</th>
              <th>Treatment Card #</th>
              <th>Received At</th>
            </tr>
          </thead>
          <tbody>
            ${data.payments
              .map(
                (payment) => `
              <tr>
                <td>${data.payments.indexOf(payment) + 1}</td>
                <td>${payment.receiptNumber}</td>
                <td>${payment.receiptDate}</td>
                <td>${payment.receivedFrom}</td>
                <td>${payment.paymentType}</td>
                <td>${payment.description}</td>
                <td>${payment.amount}</td>
                <td>${payment.paymentRef}</td>
                <td>${payment.cardNumber}</td>
                <td>${payment.receivedDate}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </body>
    </html>
  `;
};

export const downloadExcel = (htmlContent) => {
  const blob = new Blob([htmlContent], { type: "application/vnd.ms-excel" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const fileName = `payments-report-${
    new Date().toISOString().split("T")[0]
  }.xls`;

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
