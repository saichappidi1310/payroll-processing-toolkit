

const employees = [
  { name: "Alice Johnson",  hourlyRate: 22.50, hoursWorked: 45 }, // overtime
  { name: "Marcus Rivera",  hourlyRate: 18.00, hoursWorked: 40 }, // exactly 40
  { name: "Priya Patel",    hourlyRate: 30.00, hoursWorked: 52 }, // heavy overtime
  { name: "Derek Thompson", hourlyRate: 15.50, hoursWorked: 38 }, // under 40
  { name: "Sara Kim",       hourlyRate: 25.00, hoursWorked: 41 }, // slight overtime
];



// Returns pay for regular hours only — capped at 40

function calculateBasePay(rate, hours) {
  const regularHours = Math.min(hours, 40); // never exceed 40 for base pay
  return rate * regularHours;
}

// Quick individual test

console.log("calculateBasePay(20, 45)  →", calculateBasePay(20, 45).toFixed(2));  // expect 800.00
console.log("calculateBasePay(20, 35)  →", calculateBasePay(20, 35).toFixed(2));  // expect 700.00



//Returns 1.5x the hourly rate for every hour worked beyond 40

function calculateOvertimePay(rate, hours) {
  if (hours <= 40) return 0;              // no overtime if at or under 40 hrs
  const overtimeHours = hours - 40;
  return rate * 1.5 * overtimeHours;
}

console.log("calculateOvertimePay(20, 45) →", calculateOvertimePay(20, 45).toFixed(2)); // expect 150.00
console.log("calculateOvertimePay(20, 38) →", calculateOvertimePay(20, 38).toFixed(2)); // expect 0.00



// Deducts 15% tax and returns the tax amount

function calculateTaxes(grossPay) {
  return grossPay * 0.15;
}

console.log("calculateTaxes(1000)         →", calculateTaxes(1000).toFixed(2)); // expect 150.00



// Combines all three functions and returns a full payroll object

function processPayroll(employee) {
  const basePay     = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
  const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
  const grossPay    = basePay + overtimePay;
  const taxes       = calculateTaxes(grossPay);
  const netPay      = grossPay - taxes;

  return {
    name:        employee.name,
    basePay:     parseFloat(basePay.toFixed(2)),
    overtimePay: parseFloat(overtimePay.toFixed(2)),
    grossPay:    parseFloat(grossPay.toFixed(2)),
    netPay:      parseFloat(netPay.toFixed(2)),
  };
}





console.log("\n==============================================");
console.log("        FULL PAYROLL REPORT                  ");
console.log("==============================================");

employees.forEach((employee) => {
  const payroll = processPayroll(employee);

  console.log(`\n👤 ${payroll.name}`);
  console.log(`   Base Pay:     $${payroll.basePay.toFixed(2)}`);
  console.log(`   Overtime Pay: $${payroll.overtimePay.toFixed(2)}`);
  console.log(`   Gross Pay:    $${payroll.grossPay.toFixed(2)}`);
  console.log(`   Taxes (15%):  $${(payroll.grossPay * 0.15).toFixed(2)}`);
  console.log(`   Net Pay:      $${payroll.netPay.toFixed(2)}`);
  console.log("----------------------------------------------");
});