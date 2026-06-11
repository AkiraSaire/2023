// Array to store payslip data
var payslipHistory = [];

function calculate() {
  var employeeName = document.getElementById("employee-name").value;
  var employeeId = document.getElementById("employee-id").value;
  var hourWorked = document.getElementById("hour-worked").value;
  var annualSalary = document.getElementById("annual-salary").value;
  var sss = document.getElementById("sss").value;
  var philHealth = document.getElementById("phil-health").value;
  var pagIbig = document.getElementById("pag-ibig").value;

  var hourlyRate = grossPay / 30000;
  var grossPay = hourlyRate * hourWorked;
  var sssDeduction = sss - hourWorked;
  var philHealthDeduction = philHealth - hourWorked;
  var pagIbigDeduction = pagIbig - hourWorked;
  var totalDeductions = sssDeduction + philHealthDeduction + pagIbigDeduction;
  var netPay = annualSalary - totalDeductions;
  /*
  var hourlyRate = annualSalary / 2080;
  var grossPay = hourlyRate * hourWorked;
  var totalDeductions = parseFloat(sss) + parseFloat(philHealth) + parseFloat(pagIbig);
  var netPay = grossPay - totalDeductions;
  */
  // Create a new payslip object
  var payslip = {
    employeeName: employeeName,
    employeeId: employeeId,
    hourWorked: hourWorked,
    annualSalary: annualSalary,
    grossPay: grossPay,
    sss: sss,
    philHealth: philHealth,
    pagIbig: pagIbig,
    totalDeductions: totalDeductions,
    netPay: netPay
  };
  
  // Add the payslip to the history array
  payslipHistory.push(payslip);
  
  // Clear the input fields
  document.getElementById("employee-name").value = "";
  document.getElementById("employee-id").value = "";
  document.getElementById("hour-worked").value = "";
  document.getElementById("annual-salary").value = "";
  document.getElementById("sss").value = "";
  document.getElementById("phil-health").value = "";
  document.getElementById("pag-ibig").value = "";
  
  // Display the payslip
 //hahahah gumana din
  
  // Display the history table
  displayHistory();
}

function displayPayslip(payslip) {
  var output = document.getElementById("payslip-output");
  var payslipHTML = `
    <div class="payslip">
      <div class="payslip-header">
        <h3>${payslip.employeeName}</h3>
        <button type="button" onclick="deletePayslip(event, ${payslipHistory.length - 1})">Delete</button>
        <button type="button" onclick="printButton">Print</button>
      </div>
      <div class="payslip-content">
        <p>Employee ID: ${payslip.employeeId}</p>
        <p>Hour Worked: ${payslip.hourWorked}</p>
        <p>Annual Salary: ${payslip.annualSalary}</p>
        <p>Gross Pay: ${payslip.grossPay.toFixed(2)}</p>
        <p>SSS: ${payslip.sss}</p>
        <p>Phil Health: ${payslip.philHealth}</p>
        <p>Pag-ibig: ${payslip.pagIbig}</p>
        <p>Total Deductions: ${payslip.totalDeductions.toFixed(2)}</p>
        <p>Net Pay: ${payslip.netPay.toFixed(2)}</p>
      </div>
    </div>
  `;
  output.innerHTML = payslipHTML;
}

function displayHistory() {
  var historyBody = document.getElementById("history-body");
  historyBody.innerHTML = "";
  for (var i = 0; i < payslipHistory.length; i++) {
    var payslip = payslipHistory[i];
    var row = `
      <tr>
        <td>${payslip.employeeName}</td>
        <td>${payslip.employeeId}</td>
        <td>${payslip.hourWorked}</td>
        <td>${payslip.annualSalary}</td>
        <td>${payslip.grossPay.toFixed(2)}</td>
        <td>${payslip.sss}</td>
        <td>${payslip.philHealth}</td>
        <td>${payslip.pagIbig}</td>
        <td>${payslip.totalDeductions.toFixed(2)}</td>
        <td>${payslip.netPay.toFixed(2)}</td>
        <td><button type="button" id="button" onclick="deletePayslip(event, ${i})">Delete</button></td>
        <td><button type="button" id="button" onclick="printButton">Print</button></td>
      </tr>
    `;
    historyBody.innerHTML += row;
    
    // Add an event listener to the Print button
    var printButton = historyBody.getElementsByTagName("button")[i*2+1];
    printButton.addEventListener("click", function() {
      const printContent = `
     
       
      <style>
      body {
        font-family: Arial, sans-serif;
        font-size: 12px;
      }
    
      table {
        border-collapse: collapse;
        width: 100%;
      }
      th, td {
        border: 1px solid #ddd;
        padding: 8px;
        text-align: left;
      }
      th {
        background-color: green;
      }
      .payslip-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }
      .payslip-header h3 {
        margin: 0;
        font-size: 15px;
        text-align: center;

        justify-content: center;
        align-items: center;
        color: green;
   
      }
      .payslip-header button {
        background-color: #4CAF50;
        border: none;
        color: white;
        padding: 8px 12px;
        text-align: center;
        text-decoration: none;
        display: inline-block;
        font-size: 12px;
        margin: 4px 2px;
        cursor: pointer;
        border-radius: 4px;
        
      }

    
      image {
        width: 100%;
        height: 100%;
      }
      </style>
    
      <div class="payslip">
      <div class="payslip-header">
        <h3><center>MNHS Payslip</center></h3>
        <img src="./pic/mnhs-removebg-preview.png" class="image">
      </div>
      <div class="payslip-content">
        <table>
          <tr>
            <th>Employee Name</th>
            <td>${payslip.employeeName}</td>
            
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Employee ID</th>
            <td>${payslip.employeeId}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Hour Worked</th>
            <td>${payslip.hourWorked}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Annual Salary</th>
            <td>${payslip.annualSalary}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Gross Pay</th>
            <td>${payslip.grossPay}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>SSS</th>
            <td>${payslip.sss}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Phil Health</th>
            <td>${payslip.philHealth}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Pag-ibig</th>
            <td>${payslip.pagIbig}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Total Deductions</th>
            <td>${payslip.totalDeductions}</td>
          </tr>
          <tr><td></td></tr>
          <tr>
            <th>Net Pay</th>
            <td>${payslip.netPay}</td>
          </tr>
        </table>
      </div>
    </div>
      <hr>
      `;
      const popupWin = window.open (",'_blank','width=800',height=500'");
      popupWin.document.open();

      popupWin.document.write(`<hmtl><body onload="window.print();">${printContent}</body></hmtl>`);
      popupWin.document.close();
    });
  }
}

function deletePayslip(event, index) {
  event.preventDefault();
  payslipHistory.splice(index, 1);
  displayHistory();
}

// Add event listener to the "Calculate" button
var calculateButton = document.getElementById("calculate-button");
calculateButton.addEventListener("click", calculate);


function printPayslip(event, index) {
  event.preventDefault();
  var payroll = payslipHistory[index];
  payslipHistory(payroll);
  window.print();
}

// Add print button to the payslip output





//




























































/*
// Array to store payslip data
var payslipHistory = [];

function calculate() {
  var employeeName = document.getElementById("employee-name").value;
  var employeeId = document.getElementById("employee-id").value;
  var hourWorked = document.getElementById("hour-worked").value;
  var annualSalary = document.getElementById("annual-salary").value;
  var sss = document.getElementById("sss").value;
  var philHealth = document.getElementById("phil-health").value;
  var pagIbig = document.getElementById("pag-ibig").value;

  var hourlyRate = grossPay / 30000;
  var grossPay = hourlyRate * hourWorked;
  var sssDeduction = sss - hourWorked;
  var philHealthDeduction = philHealth - hourWorked;
  var pagIbigDeduction = pagIbig - hourWorked;
  var totalDeductions = sssDeduction + philHealthDeduction + pagIbigDeduction;
  var netPay = annualSalary - totalDeductions;
  /*
  var hourlyRate = annualSalary / 2080;
  var grossPay = hourlyRate * hourWorked;
  var totalDeductions = parseFloat(sss) + parseFloat(philHealth) + parseFloat(pagIbig);
  var netPay = grossPay - totalDeductions;
  */
  // Create a new payslip object
  /*
  var payslip = {
    employeeName: employeeName,
    employeeId: employeeId,
    hourWorked: hourWorked,
    annualSalary: annualSalary,
    grossPay: grossPay,
    sss: sss,
    philHealth: philHealth,
    pagIbig: pagIbig,
    totalDeductions: totalDeductions,
    netPay: netPay
  };
  
  // Add the payslip to the history array
  payslipHistory.push(payslip);
  
  // Clear the input fields
  document.getElementById("employee-name").value = "";
  document.getElementById("employee-id").value = "";
  document.getElementById("hour-worked").value = "";
  document.getElementById("annual-salary").value = "";
  document.getElementById("sss").value = "";
  document.getElementById("phil-health").value = "";
  document.getElementById("pag-ibig").value = "";
  
  // Display the payslip
 //hahahah gumana din
  
  // Display the history table
  displayHistory();
}

function displayPayslip(payslip) {
  var output = document.getElementById("payslip-output");
  var payslipHTML = `
    <div class="payslip">
      <div class="payslip-header">
        <h3>${payslip.employeeName}</h3>
        <button type="button" onclick="deletePayslip(event, ${payslipHistory.length - 1})">Delete</button>
        <button type="button" onclick="window.print()">Print</button>
      </div>
      <div class="payslip-content">
        <p>Employee ID: ${payslip.employeeId}</p>
        <p>Hour Worked: ${payslip.hourWorked}</p>
        <p>Annual Salary: ${payslip.annualSalary}</p>
        <p>Gross Pay: ${payslip.grossPay.toFixed(2)}</p>
        <p>SSS: ${payslip.sss}</p>
        <p>Phil Health: ${payslip.philHealth}</p>
        <p>Pag-ibig: ${payslip.pagIbig}</p>
        <p>Total Deductions: ${payslip.totalDeductions.toFixed(2)}</p>
        <p>Net Pay: ${payslip.netPay.toFixed(2)}</p>
      </div>
    </div>
  `;
  output.innerHTML = payslipHTML;
}

function displayHistory() {
  var historyBody = document.getElementById("history-body");
  historyBody.innerHTML = "";
  for (var i = 0; i < payslipHistory.length; i++) {
    var payslip = payslipHistory[i];
    var row = `
      <tr>
        <td>${payslip.employeeName}</td>
        <td>${payslip.employeeId}</td>
        <td>${payslip.hourWorked}</td>
        <td>${payslip.annualSalary}</td>
        <td>${payslip.grossPay.toFixed(2)}</td>
        <td>${payslip.sss}</td>
        <td>${payslip.philHealth}</td>
        <td>${payslip.pagIbig}</td>
        <td>${payslip.totalDeductions.toFixed(2)}</td>
        <td>${payslip.netPay.toFixed(2)}</td>
        <td><button type="button" onclick="deletePayslip(event, ${i})">Delete</button></td>
        <td><button type="button" onclick="window.print()">Print</button></td>
      </tr>
    `;
    historyBody.innerHTML += row;

    
    // Add an event listener to the Print button
    var printButton = historyBody.getElementsByTagName("button")[i*2+1];
    printButton.addEventListener("click", function() {
      displayPayslip(payslip);
      window.print();
    });
  }
}




function deletePayslip(event, index) {
  event.preventDefault();
  payslipHistory.splice(index, 1);
  displayHistory();
}

// Add event listener to the "Calculate" button
var calculateButton = document.getElementById("calculate-button");
calculateButton.addEventListener("click", calculate);


function printPayslip(event, index) {
  event.preventDefault();
  var payroll = payslipHistory[index];
  payslipHistory(payroll);
  window.print();
}
*/
// Add print button to the payslip output





//