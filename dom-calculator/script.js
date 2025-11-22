// ----------------------
// انتخاب عناصر
// ----------------------
const display = document.getElementById("display");
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const decimalButton = document.querySelector(".decimal");
const equalsButton = document.getElementById("equals");

// ----------------------
// متغیرهای ماشین حساب
// ----------------------
let firstOperand = "";
let secondOperand = "";
let currentOperator = null;
let shouldResetScreen = false;

// ----------------------
// نمایشگر
// ----------------------
function updateDisplay(value) {
  display.textContent = value;
}

// ----------------------
// اضافه کردن اعداد
// ----------------------
numberButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (display.textContent === "0" || shouldResetScreen) {
      display.textContent = "";
      shouldResetScreen = false;
    }
    display.textContent += btn.dataset.num;
  });
});

// ----------------------
// انتخاب عملگر
// ----------------------
operatorButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const op = btn.dataset.op;

    // پاک کردن (C)
    if (op === "clear") {
      clearAll();
      return;
    }

    // بک‌اسپیس ←
    if (op === "delete") {
      display.textContent = display.textContent.slice(0, -1) || "0";
      return;
    }

    // عملیات ریاضی
    if (currentOperator !== null && !shouldResetScreen) {
      evaluate();
    }

    firstOperand = display.textContent;
    currentOperator = op;
    shouldResetScreen = true;
  });
});

// ----------------------
// دکمه مساوی
// ----------------------
equalsButton.addEventListener("click", () => {
  evaluate();
});

// ----------------------
// دکمه اعشاری
// ----------------------
decimalButton.addEventListener("click", () => {
  if (shouldResetScreen) {
    display.textContent = "0";
    shouldResetScreen = false;
  }
  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
});
console.log("eval ->", { currentOperator, firstOperand, secondOperand });

// ----------------------
// تابع انجام عملیات
// ----------------------
/* ---------- resilient operate ---------- */
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Error"; // تقسیم بر صفر
  return a / b;
}

/**
 * operator: string matching data-op values ("add","subtract","multiply","divide")
 * a, b: numbers or numeric-strings
 */
function operate(operator, a, b) {
  // تبدیل قابل اعتماد به عدد
  const na = Number(a);
  const nb = Number(b);

  if (Number.isNaN(na) || Number.isNaN(nb)) {
    console.error("operate: non-numeric input", { operator, a, b });
    return "Error";
  }

  switch (operator) {
    case "add": return add(na, nb);
    case "subtract": return subtract(na, nb);
    case "multiply": return multiply(na, nb);
    case "divide": return divide(na, nb);
    default:
      console.error("operate: unknown operator", operator);
      return "Error";
  }
}

/* ---------- resilient evaluate ---------- */
function evaluate() {
  // اگر عملگر تعریف نشده است، کاری نکن
  if (currentOperator === null) return;

  // اگر صفحه برای ریست آماده‌ست (کاربر بلافاصله بعد از operator، مساوی را زده)
  if (shouldResetScreen) return;

  // خواندن مقدار دوم از نمایشگر
  secondOperand = display.textContent;

  // محافظت: اگر مقدار دوم خالی یا غیرعددی است، از انجام محاسبه جلوگیری کن
  if (secondOperand === "" || secondOperand === null) {
    console.warn("evaluate: secondOperand empty");
    return;
  }

  const result = operate(currentOperator, firstOperand, secondOperand);

  // اگر operate خطا داد (مثلاً "Error") نمایش مناسب بده
  if (result === "Error") {
    updateDisplay("Error");
  } else {
    // نمایش نتیجه را به صورت منظم (حذف اعشار خیلی طولانی)
    const normalized = Number(result);
    // اگر عدد است نمایش با حداکثر 12 رقم معقول (اجتناب از نمایش علمی طولانی)
    if (!Number.isNaN(normalized)) {
      // محدود کردن تعداد اعشار تا 10 یا کمتر بسته به نیاز
      const displayVal = Number.isInteger(normalized) ? normalized : parseFloat(normalized.toFixed(10));
      updateDisplay(String(displayVal));
      // آماده‌سازی برای عمل بعدی: نتیجه becomes firstOperand
      firstOperand = String(displayVal);
    } else {
      updateDisplay("Error");
    }
  }

  currentOperator = null;
  shouldResetScreen = true; // بعد از محاسبه نمایش باید ریست شود اگر کاربر عدد جدید وارد کند
}
// ----------------------
// پاک کردن همه چیز
// ----------------------
function clearAll() {
  firstOperand = "";
  secondOperand = "";
  currentOperator = null;
  shouldResetScreen = false;
  updateDisplay("0");
}
