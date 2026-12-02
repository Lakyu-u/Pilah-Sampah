function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Pilah Sampah Pabrik')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getLeaderboard() {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = sheet.getDataRange().getValues();
    if (data.length <= 1) return [];
    
    var scores = [];
    for (var i = 1; i < data.length; i++) {
      var name = data[i][1];
      var dept = data[i][2];
      var score = parseInt(data[i][3]) || 0;
      var date = data[i][0] ? new Date(data[i][0]).toLocaleDateString('id-ID', {day:'numeric', month:'short'}) : '';
      if (name) {
        scores.push({ n: name, d: dept, s: score, t: date });
      }
    }
    scores.sort(function(a, b) { return b.s - a.s; });
    return scores.slice(0, 15);
  } catch (e) {
    return [];
  }
}

// FUNGSI UTAMA BGM 100% PASTI JALAN
function getBgmBase64() {
  try {
    var files = DriveApp.getFilesByName("BGM_GAME.MP3");
    if (files.hasNext()) {
      var file = files.next();
      var blob = file.getBlob();
      return "data:" + blob.getContentType() + ";base64," + Utilities.base64Encode(blob.getBytes());
    }
    return null;
  } catch (e) {
    return null;
  }
}