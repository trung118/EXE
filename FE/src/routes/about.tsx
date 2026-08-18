import { Link } from 'react-router-dom'
import { Leaf, Flame, Heart, Sparkles, Wind, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import Reveal from '@/components/Reveal'
import largeImage1 from '@/assets/55294e3d-3018-4890-9afd-28258fd20c63.png'
import suongmoc1 from '@/assets/suongmoc1.png'
import suongtra1 from '@/assets/suongtra1.png'
import abcImage from '@/assets/abc.png'
import storyCraftImage from '@/assets/story-craft.jpg'
import dscImage from '@/assets/_DSC6052.jpg'
import heroCandlesImage from '@/assets/Logo2.jpg'
import centerLogo from '@/assets/LOGO (1)-Photoroom.png'

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-[#f8f5f0] rounded-full mix-blend-multiply filter blur-[100px] opacity-70 transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-[#f5ede0] rounded-full mix-blend-multiply filter blur-[120px] opacity-60 transform translate-x-1/3 translate-y-1/3"></div>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Text Column */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="space-y-8">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#f8f5f0] text-[#8b6e4e] text-xs font-semibold tracking-widest uppercase">
                    Câu Chuyện Của Chúng Tôi
                  </div>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1a1510] leading-[1.1] tracking-tight">
                    VỀ DU HƯƠNG
                  </h1>
                  <div className="space-y-6 text-base md:text-lg text-gray-600 leading-relaxed font-light">
                    <p>
                      Với mong muốn mang lại sự bình yên trong từng không gian sống, Du Hương tự hào là thương hiệu nến thơm thủ công thuần Việt, đồng hành cùng bạn trên hành trình tìm về những giá trị nguyên bản nhất của cảm xúc.
                    </p>
                    <p>
                      Chúng tôi chuyên chế tác nến thơm từ sáp dừa tự nhiên, kết hợp tinh dầu nguyên chất để tạo ra những tác phẩm không chỉ lan tỏa mùi hương mà còn xoa dịu tâm hồn. Mỗi hũ nến đều phản ánh sự <strong>tận tâm, sáng tạo và cam kết chất lượng ở từng chi tiết.</strong>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Bento Box Images */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="grid grid-cols-3 gap-4 h-[450px] md:h-[650px]">
                  <div className="col-span-2 h-full rounded-3xl overflow-hidden shadow-lg transform transition-transform hover:scale-[1.02] duration-500">
                    <img src={largeImage1} alt="Du Huong Workshop" className="w-full h-full object-cover" />
                  </div>
                  <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
                    <div className="rounded-3xl overflow-hidden shadow-lg transform transition-transform hover:scale-[1.02] duration-500">
                      <img src={suongmoc1} alt="Sương Mộc" className="w-full h-full object-cover" />
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-lg transform transition-transform hover:scale-[1.02] duration-500">
                      <img src={suongtra1} alt="Sương Trà" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Meaning Section */}
      <section className="relative z-10 py-24 bg-[#f8f5f0] text-[#1a1510] overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 70% 30%, #c8a97e 0%, transparent 50%)'
        }} />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <Reveal>
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src={heroCandlesImage} alt="Du Hương Vibe" className="w-full h-full object-cover" />
                </div>
              </Reveal>
            </div>

            {/* Text Column */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <Reveal>
                <div className="mb-12">
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ý NGHĨA TÊN GỌI</h2>
                  <p className="text-[#8b6e4e] text-xl font-light italic">"The scent of healing."</p>
                </div>

                <div className="space-y-10">
                  {/* Phiêu Du */}
                  <div className="relative pl-8 border-l-2 border-[#c8a97e]/30">
                    <div className="absolute left-0 top-0 w-[3px] h-8 bg-[#c8a97e] -translate-x-[2px]" />
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      {/* <Wind className="w-6 h-6 text-[#8b6e4e]" /> */}
                      "Du" là Phiêu du
                    </h3>
                    <p className="text-gray-600 font-light leading-relaxed">
                      Mùi hương ấy giống như một chiếc khinh khí cầu vô hình, nhẹ nhàng nhấc bổng tâm trí bạn ra khỏi căn phòng ngột ngạt, đưa bạn tìm về một vùng ký ức bình yên — có thể là một buổi chiều ngập nắng, một góc rừng thông Đà Lạt sau cơn mưa.
                    </p>
                  </div>

                  {/* Dụ hoặc */}
                  <div className="relative pl-8 border-l-2 border-[#c8a97e]/30">
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      {/* <Sparkles className="w-6 h-6 text-[#8b6e4e]" /> */}
                      "Du" là Dụ hoặc
                    </h3>
                    <p className="text-gray-600 font-light leading-relaxed">
                      Đó không phải là sự mê hoặc hào nhoáng, ồn ào. Đó là cái chạm rất khẽ của mùi hương, nhẹ nhàng "dụ" bạn hãy đặt chiếc điện thoại xuống, "dụ" bạn chậm lại một nhịp, ngồi yên và lắng nghe chính nhịp thở của mình.
                    </p>
                  </div>

                  {/* Dư vị */}
                  <div className="relative pl-8 border-l-2 border-[#c8a97e]/30">
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      {/* <Moon className="w-6 h-6 text-[#8b6e4e]" /> */}
                      "Du" là Dư vị
                    </h3>
                    <p className="text-gray-600 font-light leading-relaxed">
                      Khi bạn thổi tắt nến để đi ngủ, ánh lửa có thể lịm đi, nhưng sự ấm áp và bình yên thì vẫn dư lại, vương vấn trong căn phòng, vỗ về bạn vào một giấc ngủ thật sâu và ngon giấc.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Why Coconut Wax Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Column */}
            <div className="order-2 lg:order-1">
              <Reveal>
                <div className="space-y-8 pr-0 lg:pr-12">
                  <h2 className="text-4xl md:text-5xl font-bold text-[#1a1510] tracking-tight">TẠI SAO LÀ SÁP DỪA?</h2>
                  <div className="w-20 h-[2px] bg-[#c8a97e]" />
                  <div className="space-y-6 text-base md:text-lg text-gray-600 leading-relaxed font-light">
                    <p>
                      Phần lớn nến thị trường dùng paraffin — phụ phẩm của dầu mỏ. Khi đốt, paraffin thải ra benzene, toluene và những hạt muội không tốt cho phổi, nhất là trong phòng kín.
                    </p>
                    <p>
                      Sáp dừa thì khác. <strong>Sạch hơn, cháy chậm hơn 50%, ánh nến vàng ấm thay vì xám lạnh.</strong> Quan trọng nhất: Việt Nam có dừa. Chúng tôi không cần nhập sáp đậu nành từ Mỹ hay sáp ong từ châu Âu.
                    </p>
                    <p>
                      Công thức Du Hương là sự kết hợp hoàn hảo giữa sáp dừa và sáp đậu nành — tỷ lệ vàng cho cả độ giữ hương lẫn ánh nến đẹp, an toàn tuyệt đối cho sức khỏe người sử dụng.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Image Grid */}
            <div className="order-1 lg:order-3">
              <Reveal>
                <div className="grid grid-cols-2 gap-4 h-[400px] md:h-[700px]">
                  <div className="col-span-1 grid grid-rows-2 gap-4 h-full">
                    <div className="rounded-[2rem] overflow-hidden shadow-md transform transition-transform hover:-translate-y-1 duration-500">
                      <img src={abcImage} alt="Gift Box" className="w-full h-full object-cover" />
                    </div>
                    <div className="rounded-[2rem] overflow-hidden shadow-md transform transition-transform hover:-translate-y-1 duration-500">
                      <img src={storyCraftImage} alt="Crafting" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="col-span-1 h-full rounded-[2rem] overflow-hidden shadow-lg mt-8 transform transition-transform hover:-translate-y-1 duration-500">
                    <img src={dscImage} alt="Sương Mộc" className="w-full h-full object-cover" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Centered Layout */}
      <section className="relative z-10 py-32 bg-[#f8f9fa] px-6 overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-40">
          <div className="w-[800px] h-[800px] bg-[#eef2f5] rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal>
            <div className="text-center mb-24">
              <h2 className="text-4xl md:text-5xl font-bold text-[#1f2937] mb-6 tracking-tight uppercase">GIÁ TRỊ CỐT LÕI</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12 items-center relative">
            
            {/* Left Column */}
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              {/* Item 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="bg-white p-8 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]"
              >
                <h3 className="text-2xl font-bold text-[#1f2937] mb-4">Thuần Tự Nhiên</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  Sáp dừa, sáp đậu nành, tinh dầu nguyên chất. Không dùng paraffin hay các chất phụ gia độc hại, an toàn tuyệt đối cho người sử dụng.
                </p>
              </motion.div>
              
              {/* Item 2 */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white p-8 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]"
              >
                <h3 className="text-2xl font-bold text-[#1f2937] mb-4">Thủ Công Từng Mẻ</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  Được đổ tay tỉ mỉ từng mẻ nhỏ. Sự tận tâm được gửi gắm trong từng hũ nến để đảm bảo chất lượng trọn vẹn nhất.
                </p>
              </motion.div>
            </div>

            {/* Center Logo Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="flex justify-center items-center order-1 lg:order-2 z-20 px-4"
            >
              <div className="relative w-64 h-64 md:w-[320px] md:h-[320px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_50px_-10px_rgba(0,0,0,0.08)] p-10">
                <div className="absolute inset-0 rounded-full border border-gray-100 scale-[1.04]"></div>
                <div className="absolute inset-0 rounded-full border border-gray-50 scale-[1.08]"></div>
                <img src={centerLogo} alt="Du Huong Logo" className="w-full h-full object-contain" />
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="flex flex-col gap-8 order-3 lg:order-3 text-left lg:text-right">
              {/* Item 3 */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="bg-white p-8 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]"
              >
                <h3 className="text-2xl font-bold text-[#1f2937] mb-4">Tốc độ & hiệu quả</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  Với quy trình chuẩn hóa và đội ngũ chuyên nghiệp, Du Hương đảm bảo tiến độ nhanh, vận hành hiệu quả và chất lượng ổn định trong từng mẻ nến.
                </p>
              </motion.div>

              {/* Item 4 */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="bg-white p-8 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)]"
              >
                <h3 className="text-2xl font-bold text-[#1f2937] mb-4">Linh hoạt sản xuất</h3>
                <p className="text-gray-500 font-light leading-relaxed">
                  Du Hương cung cấp giải pháp sản xuất linh hoạt theo nhu cầu, từ thử nghiệm mùi hương mới đến mở rộng quy mô, đảm bảo tối ưu chi phí.
                </p>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      
    </main>
  )
}
