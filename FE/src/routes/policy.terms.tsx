import React from 'react'

export default function PolicyTerms() {
  return (
    <main className="flex-1 animate-fade-in-up">
      {/* Header */}
      <div className="pt-[140px] pb-[60px] text-center" style={{ backgroundColor: '#FFF8F0' }}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium" style={{ color: '#B5281C', fontFamily: "'Cormorant Garamond', serif" }}>
          Điều khoản sử dụng
        </h1>
      </div>

      {/* Content */}
      <div className="bg-white py-16 px-6 md:px-12 min-h-[50vh]">
        <div className="max-w-4xl mx-auto space-y-4 text-gray-800 text-sm md:text-base leading-relaxed">
          <p>
            Khi sử dụng website hoặc các kênh bán hàng của Du Hương, khách hàng đồng ý tuân thủ các điều khoản và điều kiện do thương hiệu quy định.
          </p>
          <p>
            Khách hàng có trách nhiệm cung cấp đầy đủ và chính xác các thông tin cần thiết khi đặt hàng. Du Hương có quyền từ chối hoặc hủy đơn hàng trong trường hợp phát hiện thông tin không chính xác, có dấu hiệu gian lận hoặc vi phạm quy định của pháp luật.
          </p>
          <p>
            Mọi nội dung, hình ảnh, logo, thiết kế và tài liệu thuộc thương hiệu Du Hương đều thuộc quyền sở hữu của Du Hương và được pháp luật về sở hữu trí tuệ bảo hộ. Nghiêm cấm mọi hành vi sao chép, sử dụng hoặc phát tán dưới bất kỳ hình thức nào khi chưa có sự đồng ý bằng văn bản của Du Hương.
          </p>
          <p>
            Du Hương có quyền cập nhật hoặc điều chỉnh các chính sách và điều khoản sử dụng khi cần thiết nhằm phù hợp với hoạt động kinh doanh và quy định của pháp luật. Các thay đổi sẽ được công bố trên các kênh truyền thông chính thức của thương hiệu trước khi áp dụng.
          </p>
        </div>
      </div>
    </main>
  )
}
