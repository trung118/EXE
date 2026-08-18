import React from 'react'

export default function PolicyReturn() {
  return (
    <main className="flex-1 animate-fade-in-up">
      {/* Header */}
      <div className="pt-[140px] pb-[60px] text-center" style={{ backgroundColor: '#FFF8F0' }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium" style={{ color: '#B5281C', fontFamily: "'Cormorant Garamond', serif" }}>
          Chính sách đổi trả
        </h1>
      </div>

      {/* Content */}
      <div className="bg-white py-16 px-6 md:px-12 min-h-[50vh]">
        <div className="max-w-4xl mx-auto space-y-4 text-gray-800 text-sm md:text-base leading-relaxed">
          <p>
            Du Hương hỗ trợ đổi trả sản phẩm trong vòng <strong>07 ngày</strong> kể từ ngày khách hàng nhận hàng đối với các trường hợp sau:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Sản phẩm bị nứt, vỡ hoặc hư hỏng trong quá trình vận chuyển.</li>
            <li>Giao sai mẫu, sai mùi hương hoặc sai số lượng theo đơn đặt hàng.</li>
            <li>Sản phẩm có lỗi từ nhà sản xuất.</li>
          </ul>
          
          <p className="font-semibold pt-2">
            Điều kiện đổi trả:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Sản phẩm chưa qua sử dụng.</li>
            <li>Còn nguyên bao bì, hộp và phụ kiện đi kèm (nếu có).</li>
            <li>Có hình ảnh hoặc video chứng minh tình trạng sản phẩm khi nhận hàng.</li>
          </ul>
          
          <p className="pt-2">
            Du Hương <strong>không áp dụng</strong> đổi trả trong các trường hợp khách hàng không còn nhu cầu sử dụng, không yêu thích mùi hương sau khi đã mở hoặc sử dụng sản phẩm, hoặc sản phẩm bị hư hỏng do bảo quản và sử dụng không đúng hướng dẫn.
          </p>
          <p>
            Sau khi xác minh thông tin, Du Hương sẽ tiến hành đổi sản phẩm mới hoặc hoàn tiền trong vòng <strong>03–05 ngày làm việc.</strong>
          </p>
        </div>
      </div>
    </main>
  )
}
