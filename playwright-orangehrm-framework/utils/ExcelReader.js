const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');
const Logger = require('../utilities/Logger');

class ExcelReader {
  static readExcel(fileName, sheetName) {
    try {
      const filePath = path.resolve(process.cwd(), 'test-data', 'excel', fileName);
      Logger.info(`Reading Excel file: ${filePath}`);

      if (!fs.existsSync(filePath)) {
        throw new Error(`Excel file not found: ${filePath}`);
      }

      const workbook = XLSX.readFile(filePath);

      if (!workbook.SheetNames.includes(sheetName)) {
        throw new Error(
          `Sheet '${sheetName}' not found. Available sheets: ${workbook.SheetNames.join(', ')}`
        );
      }

      const worksheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(worksheet);
      const filteredRows = rows.filter(row => !row.Execute || row.Execute === 'Y');

      Logger.success(`Read ${filteredRows.length} rows from sheet '${sheetName}'`);
      return filteredRows;
    } catch (error) {
      Logger.error(`Failed to read Excel: ${error.message}`);
      return [];
    }
  }
}

module.exports = ExcelReader;
