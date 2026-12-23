// =========================================================================
// MÃ GOOGLE APPS SCRIPT ĐỒNG BỘ ONLINE CHO TẠP HÓA HUYÊN THU
// =========================================================================
// Hướng dẫn:
// 1. Tạo 1 file Google Sheets mới.
// 2. Vào Tiện ích mở rộng -> Apps Script.
// 3. Xóa hết code cũ, dán toàn bộ đoạn code này vào và bấm Lưu.
// 4. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới -> Ứng dụng web (Web app).
//    - Thực thi dưới dạng: Tôi (Me)
//    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
// 5. Copy URL ứng dụng web dán vào mục "Cài đặt & Cloud" trên Web App.

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName('Data') || ss.insertSheet('Data');
  const rawProducts = dataSheet.getRange('A1').getValue();
  const rawOrders = dataSheet.getRange('B1').getValue();

  const output = {
    products: rawProducts ? JSON.parse(rawProducts) : [],
    orders: rawOrders ? JSON.parse(rawOrders) : []
  };

  return ContentService.createTextOutput(JSON.stringify(output))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const dataSheet = ss.getSheetByName('Data') || ss.insertSheet('Data');
  const body = JSON.parse(e.postData.contents);

  if (body.action === 'saveAll') {
    dataSheet.getRange('A1').setValue(JSON.stringify(body.products || []));
    dataSheet.getRange('B1').setValue(JSON.stringify(body.orders || []));
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
