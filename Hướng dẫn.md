# LoanMatch

Website demo LoanMatch cung cấp thông tin và so sánh các sản phẩm vay dành cho khách hàng cá nhân theo mục đích vay.

## Chức năng

- Danh mục sản phẩm vay
- Lọc sản phẩm theo mục đích vay
- Trang chi tiết và bảng so sánh sản phẩm giữa các ngân hàng
- Tính khoản vay và thẩm định giả định
- Trang về chúng tôi và liên hệ
- Trang đăng nhập demo với lựa chọn vai trò và kiểm tra mật khẩu mạnh

## Chạy dự án

Mở thư mục dự án bằng VS Code và dùng Live Server để chạy `index.html`. Sau khi đăng nhập demo thành công, website mở danh sách sản phẩm tại `pages/products/Tất cả/Tất cả sản phẩm.html`. Hãy chạy qua máy chủ cục bộ vì trang danh sách dùng `fetch()` để tải dữ liệu JSON.

Thông tin đăng nhập demo:

- Email: `demo@loanmatch.vn`
- Mật khẩu: `LoanMatch@2026`

Đăng nhập chỉ được kiểm tra ở frontend và phiên chỉ được mô phỏng bằng `sessionStorage`; đây không phải cơ chế bảo mật, không bảo vệ các trang hay dữ liệu khác và không được dùng với tài khoản hoặc dữ liệu thật. Muốn triển khai thực tế cần tích hợp backend xác thực.

## Lưu ý dữ liệu

Thông tin ngân hàng trong bản mẫu chỉ phục vụ giao diện. Trước khi sử dụng thực tế, hãy thay bằng dữ liệu đã kiểm chứng từ nguồn chính thức.

Trang thẩm định giả định lọc gói vay theo ngân hàng, hiện trường thông tin tùy loại gói và ước tính hạn mức theo thu nhập, khoản nợ hiện tại và giá trị tài sản khi cần. Lãi suất hiển thị lấy từ `assets/data/Sản phẩm.json`; công cụ giả định tổng trả nợ tối đa bằng 40% thu nhập, giới hạn tài sản bảo đảm theo loại tài sản, và thời hạn tối đa riêng theo gói. Đây là giả định minh họa chung trong JavaScript, không phải chính sách ngân hàng hay quyết định phê duyệt tín dụng.
