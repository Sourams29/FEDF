<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Matrix Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h2>Matrix Operations Calculator</h2>
    <div class="controls">
      <label>Operation:
        <select id="operation">
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="transpose">Transpose</option>
        </select>
      </label>
      <div id="sizeA">
        <label>Matrix A Rows: <input type="number" id="rowsA" min="1" value="2"></label>
        <label>Matrix A Cols: <input type="number" id="colsA" min="1" value="2"></label>
      </div>
      <div id="sizeB">
        <label>Matrix B Rows: <input type="number" id="rowsB" min="1" value="2"></label>
        <label>Matrix B Cols: <input type="number" id="colsB" min="1" value="2"></label>
      </div>
      <button id="generateBtn">Generate Matrices</button>
    </div>
    <div id="matricesInput">
      <!-- Tables for input will be generated here -->
    </div>
    <button id="computeBtn">Compute</button>
    <button id="resetBtn">Reset</button>
    <div id="resultArea">
      <h3>Result</h3>
      <div id="resultMatrix"></div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
