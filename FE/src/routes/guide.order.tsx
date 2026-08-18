import React from 'react'

export default function GuideOrder() {
  return (
    <main className="flex-1 animate-fade-in-up">
      {/* Header */}
      <div className="pt-[140px] pb-[60px] text-center" style={{ backgroundColor: '#FFF8F0' }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium" style={{ color: '#B5281C', fontFamily: "'Cormorant Garamond', serif" }}>
          Hướng dẫn mua hàng
        </h1>
      </div>

      {/* Content */}
      <div className="bg-white py-16 px-6 md:px-12 min-h-[50vh]">
        <div className="max-w-4xl mx-auto space-y-8 text-gray-800 text-sm md:text-base leading-relaxed">

          <div>
            <h3 className="text-base font-semibold mb-2" style={{ color: '#B5281C' }}>
              1. Truy cập Website Du Hương
            </h3>
            <p>Vào trang sản phẩm ,tại đây sẽ hiển thị tất cả sản phẩm của Du Hương .</p>
            <p>Nhấp vào hình ảnh hoặc tên sản phẩm để xem thông tin chi tiết, bao gồm mô tả, giá cả.</p>
          </div>
    
          <div>
            <h3 className="text-base font-semibold mb-2" style={{ color: '#B5281C' }}>
              2. Thêm sản phẩm vào giỏ hàng
            </h3>
            <p>Chọn các tùy chọn sản phẩm (nếu có) và nhấp vào nút "Thêm Vào Giỏ".</p>
            <p>Xem giỏ hàng của bạn bằng cách nhấp vào biểu tượng giỏ hàng ở góc trên bên phải của trang.</p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2" style={{ color: '#B5281C' }}>
              3. Xem giỏ hàng và thanh toán
            </h3>
            <p>Trong giỏ hàng, bạn có thể xem lại các sản phẩm đã chọn, điều chỉnh số lượng hoặc xóa sản phẩm nếu cần.</p>
            <p>Khi bạn đã sẵn sàng để thanh toán, nhấp vào nút "Thanh toán ngay" để bắt đầu quá trình thanh toán.</p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2" style={{ color: '#B5281C' }}>
              4. Nhập thông tin giao hàng và thanh toán
            </h3>
            <p>Cung cấp thông tin giao hàng của bạn, bao gồm tên, địa chỉ nhận hàng và số điện thoại.</p>
            <p>Chọn phương thức thanh toán mà bạn muốn sử dụng: Chuyển khoản hoặc thanh toán khi giao hàng (SHIPCOD).</p>
            {/* <p>Chọn mã giảm nếu có.</p> */}
            <p>Xác nhận đơn hàng của bạn và nhấp vào nút "Đặt hàng".</p>
            <p>Lưu ý:Nếu chọn phương thức thanh toán là chuyển khoản,khi bạn nhấn xác nhận sẽ hiện thị mã chuyển khoản ,hãy quét mã QR và chuyển khoản trước rồi ấn "tôi đã chuyển khoản" nhé.Nếu bạn chọn không chuyển khoản và ấn "tôi đã chuyển khoản" thì đơn sẽ hủy</p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-2" style={{ color: '#B5281C' }}>
              5. Nhận hàng và phản hồi
            </h3>
            <p>Khi nhận hàng, hãy kiểm tra sản phẩm và đảm bảo rằng tất cả các món hàng đều đúng như mô tả. Nếu có bất kỳ vấn đề nào, vui lòng liên hệ với Du Hương ngay để được hỗ trợ.</p>
          </div>

        </div>
      </div>
    </main>
  )
}
