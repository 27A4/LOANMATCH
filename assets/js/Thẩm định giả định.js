document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("assessmentForm");
  const bankSelect = document.getElementById("bankId");
  const productSelect = document.getElementById("productId");
  const loanDetails = document.getElementById("loanDetails");
  const packageSpecificFields = document.getElementById("packageSpecificFields");
  const incomeLabel = document.getElementById("incomeLabel");
  const loanTerm = document.getElementById("loanTerm");
  const submitButton = document.getElementById("assessmentSubmit");
  const result = document.getElementById("assessmentResult");
  const loadError = document.getElementById("assessmentLoadError");
  const moneyFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 });
  const termsByProduct = {
    "consumer-unsecured": 60,
    "consumer-secured": 240,
    "consumer-collateral": 60,
    "business-short": 36,
    "business-long": 120,
    "auto-loan": 96,
    "real-estate-young-home": 240,
    "real-estate-land": 240,
    "real-estate-construction": 180,
    "other-refinancing": 120,
    "other-education": 120,
    "other-reimbursement": 120,
    "other-green-finance": 120
  };
  const collateralRatios = {
    property: 0.7,
    vehicle: 0.6,
    valuablePaper: 0.9
  };
  let banks = [];
  let products = [];

  function showLoadError(error) {
    loadError.hidden = false;
    loadError.textContent = "Không tải được dữ liệu ngân hàng/gói vay. Hãy chạy website bằng Live Server và thử tải lại trang.";
    console.error("Không thể tải dữ liệu thẩm định giả định:", error);
  }

  function formatCurrency(amount) {
    return `${moneyFormat.format(Math.max(0, Math.round(amount)))} VND`;
  }

  function addNumberField(name, labelText, placeholder, minimum = 1) {
    const wrapper = document.createElement("label");
    const input = document.createElement("input");
    wrapper.htmlFor = `assessment-${name}`;
    wrapper.append(document.createTextNode(labelText));
    input.id = `assessment-${name}`;
    input.name = name;
    input.type = "number";
    input.min = String(minimum);
    input.step = "1";
    input.placeholder = placeholder;
    input.required = true;
    wrapper.append(input);
    packageSpecificFields.append(wrapper);
  }

  function addCollateralFields(includeType) {
    if (includeType) {
      const wrapper = document.createElement("label");
      const select = document.createElement("select");
      wrapper.htmlFor = "assessment-collateralType";
      wrapper.append(document.createTextNode("Loại tài sản bảo đảm"));
      select.id = "assessment-collateralType";
      select.name = "collateralType";
      select.required = true;
      [
        ["property", "Bất động sản"],
        ["vehicle", "Ô tô / xe"],
        ["valuablePaper", "Giấy tờ có giá"]
      ].forEach(([value, label]) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      });
      wrapper.append(select);
      packageSpecificFields.append(wrapper);
    }

    addNumberField("collateralValue", "Giá trị tài sản bảo đảm ước tính (VND)", "Ví dụ: 1.000.000.000");
  }

  function addPackageFields(product) {
    packageSpecificFields.replaceChildren();
    incomeLabel.firstChild.textContent = product.category === "business"
      ? "Lợi nhuận ròng hàng tháng sau chi phí (VND)"
      : "Thu nhập hàng tháng sau thuế (VND)";

    if (product.id === "consumer-secured") {
      addCollateralFields(true);
    } else if (product.id === "consumer-collateral") {
      addNumberField("collateralValue", "Giá trị giấy tờ có giá cầm cố (VND)", "Ví dụ: 300.000.000");
    } else if (product.id === "auto-loan") {
      addNumberField("assetValue", "Giá xe dự kiến (VND)", "Ví dụ: 800.000.000");
    } else if (product.category === "real-estate") {
      addNumberField("assetValue", "Giá trị nhà/đất dự kiến (VND)", "Ví dụ: 2.000.000.000");
    }
  }

  function updateProducts() {
    const bankId = bankSelect.value;
    productSelect.replaceChildren(new Option(bankId ? "-- Chọn gói vay --" : "Chọn ngân hàng trước", ""));
    productSelect.disabled = !bankId;
    loanDetails.hidden = true;
    loanDetails.disabled = true;
    submitButton.disabled = true;
    packageSpecificFields.replaceChildren();
    loanTerm.replaceChildren(new Option("Chọn gói vay trước", ""));
    loanTerm.disabled = true;
    result.hidden = true;

    if (!bankId) return;

    products
      .filter((product) => {
        const productBanks = Array.isArray(product.bank_id) ? product.bank_id : [product.bank_id];
        return productBanks.map((id) => String(id).toLowerCase()).includes(bankId.toLowerCase());
      })
      .forEach((product) => {
        const option = new Option(product.name, product.id);
        option.dataset.rate = String(product.interest_rate ?? "");
        productSelect.append(option);
      });

    if (productSelect.options.length === 1) {
      productSelect.replaceChildren(new Option("Không có gói vay phù hợp", ""));
      productSelect.disabled = true;
    }
  }

  function updateTermOptions(product) {
    const maximumMonths = termsByProduct[product.id] ?? 60;
    const months = [12, 24, 36, 60, 84, 120, 180, 240].filter((term) => term <= maximumMonths);
    loanTerm.replaceChildren(...months.map((term) => new Option(`${term} tháng (${term / 12} năm)`, String(term))));
    loanTerm.value = String(maximumMonths);
    loanTerm.disabled = false;
  }

  function getSelectedProduct() {
    return products.find((product) => product.id === productSelect.value);
  }

  function calculateMonthlyPayment(principal, annualRate, months) {
    const monthlyRate = annualRate / 12;
    if (monthlyRate === 0) return principal / months;
    const growth = (1 + monthlyRate) ** months;
    return principal * monthlyRate * growth / (growth - 1);
  }

  function calculateAffordablePrincipal(monthlyBudget, annualRate, months) {
    const monthlyRate = annualRate / 12;
    if (monthlyRate === 0) return monthlyBudget * months;
    const growth = (1 + monthlyRate) ** months;
    return monthlyBudget * (growth - 1) / (monthlyRate * growth);
  }

  bankSelect.addEventListener("change", updateProducts);

  productSelect.addEventListener("change", () => {
    const product = getSelectedProduct();
    result.hidden = true;
    if (!product) {
      loanDetails.hidden = true;
      loanDetails.disabled = true;
      submitButton.disabled = true;
      return;
    }

    addPackageFields(product);
    updateTermOptions(product);
    loanDetails.hidden = false;
    loanDetails.disabled = false;
    submitButton.disabled = false;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    result.hidden = true;
    if (!form.reportValidity()) return;

    const product = getSelectedProduct();
    const bank = banks.find((item) => item.id === bankSelect.value);
    const annualRate = Number(product?.interest_rate);
    if (!product || !bank || !Number.isFinite(annualRate) || annualRate < 0) {
      showLoadError(new Error("Gói vay hoặc lãi suất không hợp lệ."));
      return;
    }

    const data = new FormData(form);
    const income = Number(data.get("monthlyIncome"));
    const existingPayments = Number(data.get("existingPayments"));
    const requestedAmount = Number(data.get("requestedAmount"));
    const months = Number(data.get("loanTerm"));
    if (![income, existingPayments, requestedAmount, months].every(Number.isFinite) || income <= 0 || existingPayments < 0 || requestedAmount <= 0 || months <= 0) {
      showLoadError(new Error("Các giá trị nhập vào không hợp lệ."));
      return;
    }

    const rate = annualRate / 100;
    const monthlyBudget = Math.max(0, income * 0.4 - existingPayments);
    const affordabilityLimit = calculateAffordablePrincipal(monthlyBudget, rate, months);
    let collateralLimit = Number.POSITIVE_INFINITY;
    const collateralValue = Number(data.get("collateralValue"));
    const assetValue = Number(data.get("assetValue"));

    if (product.id === "consumer-secured") {
      collateralLimit = collateralValue * collateralRatios[data.get("collateralType")];
    } else if (product.id === "consumer-collateral") {
      collateralLimit = collateralValue * collateralRatios.valuablePaper;
    } else if (product.id === "auto-loan") {
      collateralLimit = assetValue * 0.8;
    } else if (product.category === "real-estate") {
      collateralLimit = assetValue * 0.7;
    }

    const maximumAmount = Math.min(affordabilityLimit, collateralLimit);
    const estimatedPayment = calculateMonthlyPayment(requestedAmount, rate, months);
    const paymentRatio = ((existingPayments + estimatedPayment) / income) * 100;
    const eligible = requestedAmount <= maximumAmount && paymentRatio <= 40;
    const maximumMonths = termsByProduct[product.id] ?? 60;
    const reasons = [];

    if (requestedAmount > affordabilityLimit || paymentRatio > 40) {
      reasons.push("khoản trả nợ dự kiến vượt ngưỡng 40% thu nhập sau khi tính các khoản nợ hiện tại");
    }
    if (requestedAmount > collateralLimit) {
      reasons.push("số tiền vay vượt giới hạn tài sản bảo đảm giả định");
    }

    document.getElementById("resultTitle").textContent = eligible
      ? "KẾT QUẢ GIẢ ĐỊNH: CÓ THỂ ĐƯỢC DUYỆT"
      : "KẾT QUẢ GIẢ ĐỊNH: CHƯA ĐƯỢC DUYỆT";
    document.getElementById("resultMessage").textContent = eligible
      ? "Khoản vay đáp ứng các ngưỡng trong mô hình minh họa này. Đây không phải quyết định phê duyệt của ngân hàng."
      : `Chưa đạt điều kiện theo mô hình do ${reasons.join(" và ")}. Bạn có thể giảm số tiền vay hoặc điều chỉnh kỳ hạn. Đây không phải quyết định từ chối của ngân hàng.`;
    document.getElementById("selectedProduct").textContent = `${bank.name} — ${product.name}`;
    document.getElementById("maximumAmount").textContent = formatCurrency(maximumAmount);
    document.getElementById("interestRate").textContent = `${annualRate.toLocaleString("vi-VN", { maximumFractionDigits: 2 })}%/năm (dữ liệu demo)`;
    document.getElementById("selectedTerm").textContent = `${months} tháng (${(months / 12).toLocaleString("vi-VN")} năm)`;
    document.getElementById("maximumTerm").textContent = `${maximumMonths} tháng (${maximumMonths / 12} năm, giả định)`;
    document.getElementById("monthlyPayment").textContent = formatCurrency(estimatedPayment);
    document.getElementById("paymentRatio").textContent = `${paymentRatio.toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
    result.dataset.status = eligible ? "eligible" : "ineligible";
    result.hidden = false;
  });

  Promise.all([
    fetch("../assets/data/Ngân hàng.json").then((response) => {
      if (!response.ok) throw new Error(`Tải danh sách ngân hàng thất bại (${response.status}).`);
      return response.json();
    }),
    fetch("../assets/data/Sản phẩm.json").then((response) => {
      if (!response.ok) throw new Error(`Tải danh sách gói vay thất bại (${response.status}).`);
      return response.json();
    })
  ])
    .then(([loadedBanks, loadedProducts]) => {
      if (!Array.isArray(loadedBanks) || !Array.isArray(loadedProducts)) {
        throw new Error("Định dạng dữ liệu ngân hàng hoặc gói vay không hợp lệ.");
      }

      banks = loadedBanks;
      products = loadedProducts;
      bankSelect.replaceChildren(new Option("-- Chọn ngân hàng --", ""));
      banks.forEach((bank) => bankSelect.add(new Option(bank.name, bank.id)));
      productSelect.replaceChildren(new Option("Chọn ngân hàng trước", ""));
    })
    .catch(showLoadError);
});
