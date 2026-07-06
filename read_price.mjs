const XLSX = require('./node_modules/xlsx');
const wb = XLSX.readFile('./price_temp.xlsx');
wb.SheetNames.forEach(name => {
  console.log('=== SHEET:', name, '===');
  const ws = wb.Sheets[name];
  const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
  data.forEach((row, i) => { if (row.some(c => c !== '')) console.log(i + ':', JSON.stringify(row)); });
});
