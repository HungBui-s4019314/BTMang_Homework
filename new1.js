let intArr = [];

const $ = (id) => document.getElementById(id);

function setResult(text) {
  $("resultBox").textContent = text;
}

function renderArray() {
  $("currentArray").textContent = `[${intArr.join(", ")}]`;
}

function parseIntegerArray(raw) {
  const tokens = raw.split(",").map(t => t.trim()).filter(t => t.length > 0);
  if (tokens.length === 0) return { ok: true, data: [] };

  const data = [];
  const invalid = [];

  for (const t of tokens) {
    if (/^-?\d+$/.test(t)) data.push(Number(t));
    else invalid.push(t);
  }

  if (invalid.length > 0) {
    return { ok: false, error: `Có giá trị không phải số nguyên: ${invalid.join(", ")}` };
  }
  return { ok: true, data };
}

function requireNonEmptyArray() {
  if (intArr.length === 0) {
    setResult("❌ Mảng đang rỗng. Hãy nhập và bấm 'Lưu mảng' trước.");
    return false;
  }
  return true;
}

// 1
function sumPositive() {
  if (!requireNonEmptyArray()) return;
  const sum = intArr.filter(x => x > 0).reduce((a, b) => a + b, 0);
  setResult(`✅ (1) Tổng các số dương = ${sum}\nMảng: [${intArr.join(", ")}]`);
}

// 2
function countPositive() {
  if (!requireNonEmptyArray()) return;
  const count = intArr.filter(x => x > 0).length;
  setResult(`✅ (2) Số lượng số dương = ${count}\nMảng: [${intArr.join(", ")}]`);
}

// 3
function minAll() {
  if (!requireNonEmptyArray()) return;
  const min = Math.min(...intArr);
  setResult(`✅ (3) Số nhỏ nhất trong mảng = ${min}\nMảng: [${intArr.join(", ")}]`);
}

// 4
function minPositive() {
  if (!requireNonEmptyArray()) return;
  const positives = intArr.filter(x => x > 0);
  if (positives.length === 0) {
    setResult(`✅ (4) Không có số dương trong mảng.\nMảng: [${intArr.join(", ")}]`);
    return;
  }
  const minPos = Math.min(...positives);
  setResult(`✅ (4) Số dương nhỏ nhất = ${minPos}\nMảng: [${intArr.join(", ")}]`);
}

// 5
function lastEven() {
  if (!requireNonEmptyArray()) return;
  for (let i = intArr.length - 1; i >= 0; i--) {
    if (intArr[i] % 2 === 0) {
      setResult(`✅ (5) Số chẵn cuối cùng = ${intArr[i]}\nVị trí: ${i}\nMảng: [${intArr.join(", ")}]`);
      return;
    }
  }
  setResult(`✅ (5) Không có số chẵn => -1\nMảng: [${intArr.join(", ")}]`);
}

// 6
function doSwap() {
  if (!requireNonEmptyArray()) return;

  const i = Number($("swapI").value);
  const j = Number($("swapJ").value);

  if (!Number.isInteger(i) || !Number.isInteger(j)) {
    setResult("❌ (6) Vui lòng nhập i và j là số nguyên (0..n-1).");
    return;
  }
  if (i < 0 || j < 0 || i >= intArr.length || j >= intArr.length) {
    setResult(`❌ (6) Vị trí không hợp lệ. i, j phải thuộc [0..${intArr.length - 1}].`);
    return;
  }

  const tmp = intArr[i];
  intArr[i] = intArr[j];
  intArr[j] = tmp;

  renderArray();
  setResult(`✅ (6) Đã đổi chỗ vị trí ${i} và ${j}\nMảng mới: [${intArr.join(", ")}]`);
}

// 7
function sortAsc() {
  if (!requireNonEmptyArray()) return;
  intArr.sort((a, b) => a - b);
  renderArray();
  setResult(`✅ (7) Đã sắp xếp tăng dần\nMảng mới: [${intArr.join(", ")}]`);
}

// 8
function isPrime(n) {
  if (!Number.isInteger(n) || n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  const r = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= r; i += 2) if (n % i === 0) return false;
  return true;
}

function firstPrime() {
  if (!requireNonEmptyArray()) return;
  for (let i = 0; i < intArr.length; i++) {
    if (isPrime(intArr[i])) {
      setResult(`✅ (8) Số nguyên tố đầu tiên = ${intArr[i]}\nVị trí: ${i}\nMảng: [${intArr.join(", ")}]`);
      return;
    }
  }
  setResult(`✅ (8) Không có số nguyên tố => -1\nMảng: [${intArr.join(", ")}]`);
}

// 9
function countIntegerInRealArray() {
  const raw = $("realArrayInput").value.trim();
  if (!raw) {
    setResult("❌ (9) Bạn chưa nhập mảng số thực.");
    return;
  }

  const tokens = raw.split(",").map(t => t.trim()).filter(t => t.length > 0);
  const nums = [];
  const invalid = [];

  for (const t of tokens) {
    const x = Number(t);
    if (Number.isFinite(x)) nums.push(x);
    else invalid.push(t);
  }

  if (invalid.length > 0) {
    setResult(`❌ (9) Có giá trị không phải số: ${invalid.join(", ")}`);
    return;
  }

  const countInt = nums.filter(x => Number.isInteger(x)).length;
  setResult(`✅ (9) Số lượng số nguyên trong mảng số thực = ${countInt}\nMảng số thực: [${nums.join(", ")}]`);
}

// 10
function comparePosNeg() {
  if (!requireNonEmptyArray()) return;
  const pos = intArr.filter(x => x > 0).length;
  const neg = intArr.filter(x => x < 0).length;

  if (pos > neg) setResult(`✅ (10) Số dương nhiều hơn số âm (${pos} > ${neg})\nMảng: [${intArr.join(", ")}]`);
  else if (neg > pos) setResult(`✅ (10) Số âm nhiều hơn số dương (${neg} > ${pos})\nMảng: [${intArr.join(", ")}]`);
  else setResult(`✅ (10) Số dương bằng số âm (${pos} = ${neg})\nMảng: [${intArr.join(", ")}]`);
}

/* ====== EVENT ====== */
document.addEventListener("DOMContentLoaded", () => {
  renderArray();

  $("btnSaveArray").addEventListener("click", () => {
    const raw = $("intArrayInput").value.trim();
    const parsed = parseIntegerArray(raw);

    if (!parsed.ok) {
      setResult("❌ Lưu mảng thất bại!\n" + parsed.error);
      return;
    }

    intArr = parsed.data;
    renderArray();
    setResult(`✅ Đã lưu mảng: [${intArr.join(", ")}]`);
  });

  $("btnClearArray").addEventListener("click", () => {
    intArr = [];
    $("intArrayInput").value = "";
    $("singleIntInput").value = "";
    $("swapI").value = "";
    $("swapJ").value = "";
    $("realArrayInput").value = "";
    renderArray();
    setResult("✅ Đã xóa mảng. Hãy nhập lại để tiếp tục.");
  });

  $("btnAddOne").addEventListener("click", () => {
    const v = $("singleIntInput").value.trim();
    if (!/^-?\d+$/.test(v)) {
      setResult("❌ Giá trị thêm vào phải là số nguyên hợp lệ.");
      return;
    }
    intArr.push(Number(v));
    renderArray();
    setResult(`✅ Đã thêm ${v} vào mảng\nMảng mới: [${intArr.join(", ")}]`);
    $("singleIntInput").value = "";
  });

  document.querySelectorAll("button[data-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      const map = { sumPositive, countPositive, minAll, minPositive, lastEven, sortAsc, firstPrime, comparePosNeg };
      map[action]?.();
    });
  });

  $("btnSwap").addEventListener("click", doSwap);
  $("btnCountIntegerInReal").addEventListener("click", countIntegerInRealArray);
});
