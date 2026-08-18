import React from 'react'

export default function GuideDelivery() {
  return (
    <main className="flex-1 animate-fade-in-up">
      {/* Header */}
      <div className="pt-[140px] pb-[60px] text-center" style={{ backgroundColor: '#FFF8F0' }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium" style={{ color: '#B5281C', fontFamily: "'Cormorant Garamond', serif" }}>
          Chính sách vận chuyển và giao nhận
        </h1>
      </div>

      {/* Content */}
      <div className="bg-white py-16 px-6 md:px-12 min-h-[50vh]">
        <div className="max-w-4xl mx-auto text-gray-800 text-sm md:text-base leading-relaxed space-y-4">
          <p>
            Du Hương giao hàng trên toàn quốc thông qua các đơn vị vận chuyển uy tín:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Khu vực TP. Hồ Chí Minh:</strong> từ 1–2 ngày làm việc.</li>
            <li><strong>Các tỉnh, thành phố khác:</strong> từ 3–5 ngày làm việc.</li>
          </ul>
          <p>
            Thời gian giao hàng có thể thay đổi do điều kiện thời tiết, ngày lễ hoặc các yếu tố khách quan từ đơn vị vận chuyển.
          </p>
          <p>
            Khách hàng vui lòng kiểm tra tình trạng kiện hàng trước khi nhận. Nếu phát hiện sản phẩm bị móp, vỡ hoặc có dấu hiệu hư hỏng do vận chuyển, khách hàng cần phản hồi cho Du Hương trong vòng 24 giờ kể từ khi nhận hàng để được hỗ trợ đổi trả.
          </p>
          <p>
            Phí vận chuyển sẽ được thông báo trước khi khách hàng xác nhận đặt hàng và có thể thay đổi tùy theo khu vực giao nhận hoặc các chương trình ưu đãi của thương hiệu.
          </p>
        </div>
      </div>
    </main>
  )
}
