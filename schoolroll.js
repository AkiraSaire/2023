const payrollRecords = [];

function computePayroll() {
  const employeeName = document.getElementById("employeeName").value;
  const employeeID = document.getElementById("employeeID").value;
  const hourWorked = parseFloat(document.getElementById("hourWorked").value);
  const annualSalary = parseFloat(document.getElementById("annualSalary").value);
  const sss = parseFloat(document.getElementById("sss").value);
  const philHealth = parseFloat(document.getElementById("philHealth").value);
  const pagIbig = parseFloat(document.getElementById("pagIbig").value);

  const hourlyRate = annualSalary / 2080;
  const grossPay = hourlyRate * hourWorked;
  const sssContribution = grossPay * (sss / 100);
  const philHealthContribution = grossPay * (philHealth / 100);
  const pagIbigContribution = grossPay * (pagIbig / 100);
  const totalDeductions = sssContribution + philHealthContribution + pagIbigContribution;
  const netPay = grossPay - totalDeductions;

  const payrollRecord = { employeeName, employeeID, grossPay, sssContribution, philHealthContribution, pagIbigContribution, totalDeductions, netPay };
  payrollRecords.push(payrollRecord);

  displayPayrollRecords();
}

function deletePayrollRecord(index) {
  payrollRecords.splice(index, 1);
  displayPayrollRecords();
}

function displayPayrollRecords() {
  const payrollResult = document.getElementById("payrollResult");
  payrollResult.innerHTML = `
    <h2>Payroll Records</h2>
    <table>
      <tr>
        <th>Employee Name</th>
        <th>Employee ID</th>
        <th>Gross Pay</th>
        <th>SSS Contribution</th>
        <th>PhilHealth Contribution</th>
        <th>Pag-IBIG Contribution</th>
        <th>Total Deductions</th>
        <th>Net Pay</th>
        <th>Action</th>
      </tr>
      ${payrollRecords.map((record, index) => `
        <tr>
          <td>${record.employeeName}</td>
          <td>${record.employeeID}</td>
          <td>${record.grossPay.toFixed(2)}</td>
          <td>${record.sssContribution.toFixed(2)}</td>
          <td>${record.philHealthContribution.toFixed(2)}</td>
          <td>${record.pagIbigContribution.toFixed(2)}</td>
          <td>${record.totalDeductions.toFixed(2)}</td>
          <td>${record.netPay.toFixed(2)}</td>
          <td><button onclick="deletePayrollRecord(${index})">Delete</button></td>
        </tr>
      `).join('')}
    </table>
  `;
}




/*function computePayroll() {
	// Get input values
	var employeeName = document.getElementById("employeeName").value;
	var employeeID = document.getElementById("employeeID").value;
	var hourWorked = parseFloat(document.getElementById("hourWorked").value);
	var annualSalary = parseFloat(document.getElementById("annualSalary").value);
	var sss = parseFloat(document.getElementById("sss").value);
	var philHealth = parseFloat(document.getElementById("philHealth").value);
	var pagIbig = parseFloat(document.getElementById("pagIbig").value);
  
	// Compute payroll
	var hourlyRate = annualSalary / 2080; // Assuming 2080 work hours in a year
	var grossPay = hourlyRate * hourWorked;
	var sssContribution = grossPay * (sss / 100);
	var philHealthContribution = grossPay * (philHealth / 100);
	var pagIbigContribution = grossPay * (pagIbig / 100);
	var totalDeductions = sssContribution + philHealthContribution + pagIbigContribution;
	var netPay = grossPay - totalDeductions;
  
	// Display payroll result
	var payrollResult = document.getElementById("payrollResult");
	payrollResult.innerHTML =
	  "<h2>Payroll Result</h2>" +
	  "<p>Employee Name: " + employeeName + "</p>" +
	  "<p>Employee ID: " + employeeID + "</p>" +
	  "<p>Gross Pay: " + grossPay.toFixed(2) + "</p>" +
	  "<p>SSS Contribution: " + sssContribution.toFixed(2) + "</p>" +
	  "<p>PhilHealth Contribution: " + philHealthContribution.toFixed(2) + "</p>" +
	  "<p>Pag-IBIG Contribution: " + pagIbigContribution.toFixed(2) + "</p>" +
	  "<p>Total Deductions: " + totalDeductions.toFixed(2) + "</p>" +
	  "<p>Net Pay: " + netPay.toFixed(2) + "</p>";
  }
  
*/



/*function computePayroll() {
	// Get input values
	var employeeName = document.getElementById("employeeName").value;
	var employeeID = document.getElementById("employeeID").value;
	var hourWorked = parseFloat(document.getElementById("hourWorked").value);
	var annualSalary = parseFloat(document.getElementById("annualSalary").value);
	var sss = parseFloat(document.getElementById("sss").value);
	var philHealth = parseFloat(document.getElementById("philHealth").value);
	var pagIbig = parseFloat(document.getElementById("pagIbig").value);

	// Compute payroll
	var hourlyRate = annualSalary / 2080; // Assuming 2080 work hours in a year
	var grossPay = hourlyRate * hourWorked;
	var totalDeductions = sss + philHealth + pagIbig;
	var netPay = grossPay - totalDeductions;

	// Display payroll result
	var payrollResult = document.getElementById("payrollResult");
	payrollResult.innerHTML = "<h2>Payroll Result</h2>" +
		"<p>Employee Name: " + employeeName + "</p>" +
		"<p>Employee ID: " + employeeID + "</p>" +
		"<p>Gross Pay: " + grossPay.toFixed(2) + "</p>" +
		"<p>Total Deductions: " + totalDeductions.toFixed(2) + "</p>" +
		"<p>Net Pay: " + netPay.toFixed(2) + "</p>";
}
*/