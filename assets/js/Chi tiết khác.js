const body = document.getElementById("comparisonBody");
const detail1Name = document.getElementById("detail1Name");
const detail1Description = document.getElementById("detail1Description");
const detail1Category = document.getElementById("detail1Category");

const comparisonData = {
  "other-refinancing": {
    category: "MỤC ĐÍCH KHÁC",
    name: "Vay tái cơ cấu",
    description: "Chuyển khoản vay từ TCTD khác về để hưởng lãi suất ưu đãi và tối ưu dòng tiền.",
    banks: [
      {
        name: "Vietcombank",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân từ 18 tuổi trở lên, có năng lực pháp luật dân sự đầy đủ.</span>
          <span class="spec-line">• Đang có khoản vay tại ngân hàng khác có lịch sử trả nợ đúng hạn.</span>
          <span class="spec-line">• Có nguồn thu nhập ổn định đảm bảo khả năng trả nợ.</span>
        `,
        maxAmount: "Tối đa 100% số tiền gốc cần trả nợ trước hạn tại TCTD cũ (không vượt quá tỷ lệ cho vay trên TSBĐ).",
        maxTerm: "Thời gian vay lên tới 20 - 30 năm (tùy mục đích khoản vay gốc ban đầu).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD/Hộ chiếu, giấy xác nhận tình trạng hôn nhân.</span>
          <span class="spec-line">• Chứng từ khoản vay cũ: Hợp đồng cho vay, lịch trả nợ, xác nhận dư nợ tại TCTD cũ.</span>
          <span class="spec-line">• Hồ sơ thu nhập: Chứng minh nguồn thu trả nợ.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Giấy chứng nhận quyền sở hữu BĐS thế chấp.</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận hồ sơ</span>
          <span class="spec-line">→ Thẩm định hồ sơ</span>
          <span class="spec-line">→ Phê duyệt khoản vay</span>
          <span class="spec-line">→ Công chứng &amp; Giải ngân.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng vào ngày cố định theo thỏa thuận, tính trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Trả góp định kỳ hàng tháng hoặc hàng quý.</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá &amp; công chứng: Thanh toán theo biểu phí hiện hành.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: Từ 0,5% - 1,5% số tiền trả trước hạn trong 3 - 5 năm đầu.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      },
      {
        name: "BIDV",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân có khoản vay tại TCTD khác có lịch sử tín dụng tốt.</span>
          <span class="spec-line">• Có nguồn thu nhập ổn định đảm bảo trả nợ.</span>
          <span class="spec-line">• Có tài sản bảo đảm hợp pháp theo quy định của BIDV.</span>
        `,
        maxAmount: "Lên đến 100% dư nợ gốc còn lại tại TCTD khác (tối đa 80% giá trị TSBĐ).",
        maxTerm: "Tối đa 25 năm (không vượt quá thời hạn còn lại của khoản vay tại TCTD khác).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD của người vay và đồng sở hữu, giấy xác nhận hôn nhân.</span>
          <span class="spec-line">• Hồ sơ khoản vay cũ: Hợp đồng tín dụng, khế ước nhận nợ, bảng tính tất toán dư nợ.</span>
          <span class="spec-line">• Hồ sơ tài chính: Chứng minh thu nhập trả nợ.</span>
          <span class="spec-line">• Hồ sơ tài sản: Giấy chứng nhận quyền sở hữu BĐS.</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận &amp; Đăng ký</span>
          <span class="spec-line">→ Khảo sát &amp; Thẩm định</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân tất toán.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Định kỳ hàng tháng hoặc hàng quý theo thỏa thuận.</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá &amp; giao dịch bảo đảm: Theo quy định hiện hành.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: 0,5% - 1,5% số tiền trả trước hạn.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      }
    ]
  },

  "other-education": {
    category: "MỤC ĐÍCH KHÁC",
    name: "Vay du học",
    description: "Tài trợ học phí, chi phí sinh hoạt và chứng minh tài chính xin Visa du học.",
    banks: [
      {
        name: "BIDV",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân là người đi học hoặc thân nhân của du học sinh.</span>
          <span class="spec-line">• Có giấy báo nhập học hợp pháp từ cơ sở đào tạo ở nước ngoài.</span>
          <span class="spec-line">• Có phương án trả nợ khả thi và tài sản bảo đảm theo quy định.</span>
        `,
        maxAmount: "Tối đa 85% - 100% tổng chi phí du học theo thông báo của cơ sở đào tạo.",
        maxTerm: "Thời gian vay tối đa 10 năm (ân hạn gốc tối đa bằng thời gian khóa học).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD, hộ chiếu, giấy tờ chứng minh quan hệ thân nhân.</span>
          <span class="spec-line">• Hồ sơ du học: Giấy báo nhập học, thông báo học phí, sinh hoạt phí.</span>
          <span class="spec-line">• Hồ sơ tài chính: Chứng minh thu nhập của người vay/người bảo lãnh.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Sổ đỏ/Sổ hồng hoặc sổ tiết kiệm.</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận &amp; Đăng ký</span>
          <span class="spec-line">→ Khảo sát &amp; Thẩm định</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân học phí.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Định kỳ hàng tháng hoặc hàng quý (có hỗ trợ ân hạn gốc).</span>
        `,
        fees: `
          <span class="spec-line">• Phí xác nhận tài chính &amp; chuyển tiền nước ngoài: Theo biểu phí BIDV.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: 0,5% - 1% số tiền trả sớm.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      },
      {
        name: "VietinBank",
        condition: `
          <span class="spec-line">• Du học sinh hoặc người thân đứng ra vay vốn có hồ sơ du học hợp lệ.</span>
          <span class="spec-line">• Có nguồn thu nhập trả nợ ổn định.</span>
          <span class="spec-line">• Có tài sản bảo đảm hợp pháp.</span>
        `,
        maxAmount: "Hỗ trợ lên đến 85% tổng chi phí du học (không giới hạn số tiền nếu TSBĐ đáp ứng).",
        maxTerm: "Thời gian vay tối đa 10 năm.",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD, giấy khai sinh/đăng ký kết hôn chứng minh quan hệ nhân thân.</span>
          <span class="spec-line">• Hồ sơ du học: Thư mời nhập học, thông báo học phí, hộ chiếu/Visa.</span>
          <span class="spec-line">• Hồ sơ tài chính: Hợp đồng lao động, sao kê lương.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Sổ đỏ/Sổ hồng hoặc giấy tờ có giá.</span>
        `,
        process: `
          <span class="spec-line">Đăng ký &amp; Tiếp nhận</span>
          <span class="spec-line">→ Thẩm định hồ sơ</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Công chứng &amp; Giải ngân.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng theo dư nợ giảm dần.</span>
          <span class="spec-line">• Trả gốc: Định kỳ hàng tháng hoặc hàng quý (có áp dụng ân hạn gốc).</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá tài sản &amp; chuyển tiền quốc tế: Theo biểu phí VietinBank.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: 0,5% - 1,5% số tiền gốc trả sớm.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      }
    ]
  },

  "other-reimbursement": {
    category: "MỤC ĐÍCH KHÁC",
    name: "Vay bù đắp tài chính",
    description: "Bù đắp chi phí tiền mặt đã chi trả hoặc nộp tiền sử dụng đất, lệ phí trước bạ.",
    banks: [
      {
        name: "BIDV",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân đã dùng vốn tự có thanh toán chi phí mua nhà đất, xây sửa nhà.</span>
          <span class="spec-line">• Thời điểm thanh toán phát sinh trong vòng 12 tháng gần nhất.</span>
          <span class="spec-line">• Có đầy đủ chứng từ giao nhận tiền hợp lệ và nguồn thu trả nợ.</span>
        `,
        maxAmount: "Tối đa 80% tổng chi phí đã chi trả (không vượt quá 80% giá trị TSBĐ).",
        maxTerm: "Thời gian vay tối đa 20 - 25 năm.",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD, giấy xác nhận tình trạng hôn nhân.</span>
          <span class="spec-line">• Chứng từ đã thanh toán: Hợp đồng chuyển nhượng, biên lai nộp ngân sách nhà nước.</span>
          <span class="spec-line">• Hồ sơ tài chính: Chứng minh nguồn thu nhập trả nợ.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Giấy chứng nhận quyền sở hữu BĐS.</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận &amp; Đăng ký</span>
          <span class="spec-line">→ Khảo sát &amp; Thẩm định</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân bù đắp.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Định kỳ hàng tháng hoặc hàng quý.</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá &amp; giao dịch bảo đảm: Theo quy định.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: 0,5% - 1,5% số tiền trả trước hạn.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      },
      {
        name: "MB",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân đã dùng vốn tự có thanh toán mua nhà đất, ô tô hoặc nộp lệ phí trước bạ.</span>
          <span class="spec-line">• Chứng từ thanh toán phát sinh trong vòng 12 tháng gần nhất.</span>
          <span class="spec-line">• Có nguồn thu nhập ổn định và TSBĐ hợp pháp.</span>
        `,
        maxAmount: "Lên đến 80% - 85% tổng chi phí đã thanh toán (và tối đa 80% giá trị tài sản bảo đảm).",
        maxTerm: "Tối đa 20 - 25 năm (tùy mục đích gốc được bù đắp).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD/Hộ chiếu còn hiệu lực, Giấy đăng ký kết hôn/độc thân.</span>
          <span class="spec-line">• Chứng từ bù đắp: Hợp đồng mua bán, hóa đơn, ủy nhiệm chi, biên lai nộp thuế (≤ 12 tháng).</span>
          <span class="spec-line">• Hồ sơ thu nhập: Bảng lương/sao kê chứng minh nguồn thu trả nợ.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Sổ đỏ/Sổ hồng.</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận nhu cầu</span>
          <span class="spec-line">→ Kiểm tra chứng từ &amp; Thẩm định</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Cố định hàng tháng (ví dụ ngày 25) tính trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Trả góp định kỳ hàng tháng hoặc hàng quý.</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá tài sản &amp; công chứng: Theo quy định.</span>
          <span class="spec-line">• Phí trả trước hạn: Từ 0,5% - 2% trên số tiền gốc trả sớm.</span>
          <span class="spec-line">• Phí phạt quá hạn: Bằng 150% lãi suất trong hạn tính trên nợ gốc chậm trả.</span>
        `
      }
    ]
  },

  "other-green-finance": {
    category: "MỤC ĐÍCH KHÁC",
    name: "Vay năng lượng xanh",
    description: "Tài trợ lắp đặt hệ thống điện mặt trời mái nhà cho tiêu dùng gia đình.",
    banks: [
      {
        name: "MB",
        condition: `
          <span class="spec-line">• Khách hàng cá nhân/hộ gia đình lắp đặt điện mặt trời áp mái, thiết bị tiết kiệm năng lượng.</span>
          <span class="spec-line">• Có hợp đồng cung cấp &amp; lắp đặt với đơn vị uy tín.</span>
          <span class="spec-line">• Có nguồn thu nhập ổn định đảm bảo trả nợ.</span>
        `,
        maxAmount: "Lên đến 85% tổng giá trị đầu tư hệ thống năng lượng xanh (tối đa 500 triệu đồng nếu tín chấp, hoặc cao hơn nếu có TSBĐ).",
        maxTerm: "Thời gian vay tối đa 7 năm (84 tháng).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD/Hộ chiếu còn hiệu lực, Giấy đăng ký kết hôn/độc thân.</span>
          <span class="spec-line">• Hồ sơ dự án xanh: Hợp đồng cung cấp &amp; lắp đặt điện mặt trời, báo giá, giấy tờ nhà ở.</span>
          <span class="spec-line">• Hồ sơ thu nhập: Bảng lương/sao kê tài khoản.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Sổ đỏ/Sổ hồng hoặc giấy tờ có giá (nếu vay thế chấp).</span>
        `,
        process: `
          <span class="spec-line">Tiếp nhận nhu cầu</span>
          <span class="spec-line">→ Khảo sát &amp; Thẩm định</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Cố định hàng tháng (ví dụ ngày 25) tính trên dư nợ thực tế.</span>
          <span class="spec-line">• Trả gốc: Trả góp đều hàng tháng.</span>
        `,
        fees: `
          <span class="spec-line">• Hưởng ưu đãi lãi suất tín dụng xanh.</span>
          <span class="spec-line">• Phí định giá &amp; công chứng (nếu có TSBĐ): Theo quy định.</span>
          <span class="spec-line">• Phí trả trước hạn: 0,5% - 2% số tiền gốc trả sớm.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      },
      {
        name: "VietinBank",
        condition: `
          <span class="spec-line">• Cá nhân/hộ gia đình vay vốn đầu tư hệ thống năng lượng tái tạo, điện mặt trời áp mái.</span>
          <span class="spec-line">• Có quyền sở hữu/sử dụng hợp pháp nhà ở nơi lắp đặt.</span>
          <span class="spec-line">• Đáp ứng điều kiện tín dụng của VietinBank.</span>
        `,
        maxAmount: "Hỗ trợ lên đến 85% tổng giá trị đầu tư hệ thống.",
        maxTerm: "Thời gian vay tối đa 7 năm (84 tháng).",
        documents: `
          <span class="spec-line">• Hồ sơ pháp lý: CCCD, Giấy đăng ký kết hôn/Xác nhận độc thân.</span>
          <span class="spec-line">• Hồ sơ phương án xanh: Báo giá, hợp đồng lắp đặt thiết bị, giấy tờ nhà ở lắp đặt.</span>
          <span class="spec-line">• Hồ sơ tài chính: Bảng lương/sao kê thu nhập.</span>
          <span class="spec-line">• Hồ sơ tài sản bảo đảm: Giấy tờ tài sản thế chấp (nếu có).</span>
        `,
        process: `
          <span class="spec-line">Đăng ký &amp; Tiếp nhận</span>
          <span class="spec-line">→ Thẩm định hồ sơ</span>
          <span class="spec-line">→ Phê duyệt &amp; Ký hợp đồng</span>
          <span class="spec-line">→ Giải ngân.</span>
        `,
        repayment: `
          <span class="spec-line">• Trả lãi: Hàng tháng theo dư nợ giảm dần.</span>
          <span class="spec-line">• Trả gốc: Trả góp đều hàng tháng.</span>
        `,
        fees: `
          <span class="spec-line">• Phí định giá tài sản (nếu có): Theo biểu phí VietinBank.</span>
          <span class="spec-line">• Phí trả nợ trước hạn: 0,5% - 1,5% số tiền gốc trả sớm.</span>
          <span class="spec-line">• Phí phạt quá hạn: 150% lãi suất trong hạn.</span>
        `
      }
    ]
  }
};

async function init() {
  const id = new URLSearchParams(location.search).get("id") || "other-refinancing";
  const data = comparisonData[id] || comparisonData["other-refinancing"];

  detail1Category.textContent = data.category;
  detail1Name.textContent = data.name;
  detail1Description.textContent = data.description;

  body.innerHTML = data.banks.map(bank => `
    <tr>
      <td class="bank-cell">${bank.name}</td>
      <td>${bank.condition}</td>
      <td>${bank.maxAmount}</td>
      <td>${bank.maxTerm}</td>
      <td>${bank.documents}</td>
      <td>${bank.process}</td>
      <td>${bank.repayment}</td>
      <td>
        ${bank.fees}
        <br><br>
        <a href="../../Tính khoản vay.html"
           style="
               background-color: #f59e0b;
               color: #fff;
               padding: 10px 14px;
               border-radius: 6px;
               text-decoration: none;
               font-size: 13px;
               font-weight: 600;
               display: inline-block;
               white-space: nowrap;
           ">
            Tính khoản vay
        </a>
      </td>
      <td style="padding: 12px; text-align: center;">
        <a href="../../Liên hệ.html?bank=${encodeURIComponent(bank.name)}&product=${encodeURIComponent(data.name)}"
           style="background-color: #173d7a; color: #fff; padding: 10px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600; display: inline-block; white-space: nowrap;">
            Đăng ký tư vấn
        </a>
      </td>
    </tr>
  `).join("");
}

init();