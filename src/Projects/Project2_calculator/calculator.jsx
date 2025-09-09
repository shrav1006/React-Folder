

function Calculator() {
  // yeh function 2 numbers aur ek operator leta hai
  // aur operator ke hisaab se calculation return karta hai
  function operation(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return a / b;

    // agar koi unknown operator ho, toh message dikhao
    return "Invalid Operator";
  }

  return (
    <div>
      <h1>Calculator Example</h1>

      {/* yaha hum function call karke result show kar rahe hain */}
      <h2>10 * 20 = {operation(10, 20, "*")}</h2>
      <h2>15 + 5 = {operation(15, 5, "+")}</h2>
      <h2>30 - 12 = {operation(30, 12, "-")}</h2>
      <h2>100 / 4 = {operation(100, 4, "/")}</h2>
    </div>
  )
}

export default Calculator;
