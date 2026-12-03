function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Pilah Sampah')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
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
    return scores.slice(0, 10);
  } catch (e) {
    return [];
  }
}