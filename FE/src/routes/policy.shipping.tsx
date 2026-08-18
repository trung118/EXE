import React from 'react'

export default function PolicyShipping() {
  return (
    <main className="flex-1 animate-fade-in-up">
      {/* Header */}
      <div className="pt-[140px] pb-[60px] text-center" style={{ backgroundColor: '#FFF8F0' }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium" style={{ color: '#B5281C', fontFamily: "'Cormorant Garamond', serif" }}>
          Chính sách bảo mật
        
        </h1>
      </div>

      {/* Content */}
      <div className="bg-white py-16 px-6 md:px-12 min-h-[50vh]">
        <div className="max-w-4xl mx-auto space-y-4 text-gray-800 text-sm md:text-base leading-relaxed">
          <p>
            Du Hương cam kết bảo mật mọi thông tin cá nhân của khách hàng theo quy định của pháp luật Việt Nam. Các thông tin được thu thập bao gồm họ tên, số điện thoại, địa chỉ giao hàng, email và các thông tin cần thiết khác nhằm phục vụ quá trình đặt hàng, giao hàng và chăm sóc khách hàng.
          </p>
          <p>
            Thông tin của khách hàng chỉ được sử dụng cho các mục đích như xác nhận đơn hàng, hỗ trợ giao hàng, giải quyết khiếu nại và gửi thông tin về các chương trình ưu đãi khi có sự đồng ý của khách hàng. Du Hương cam kết không mua bán, chia sẻ hoặc tiết lộ thông tin cá nhân cho bất kỳ bên thứ ba nào, ngoại trừ các đơn vị vận chuyển hoặc cơ quan nhà nước có thẩm quyền theo quy định của pháp luật.
          </p>
          <p>
            Khách hàng có quyền yêu cầu chỉnh sửa, cập nhật hoặc xóa thông tin cá nhân bằng cách liên hệ trực tiếp với Du Hương thông qua các kênh chăm sóc khách hàng.
          </p>
        </div>
      </div>
    </main>
  )
}
