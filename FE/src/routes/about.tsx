import Reveal from '@/components/Reveal'
import { Link } from 'react-router-dom'
import storyCraftImage from '@/assets/story-craft.jpg'
import heroCandlesImage from '@/assets/hero-candles.jpg'

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden animate-fade-in">
        <div className="absolute inset-0">
          <img
            src={heroCandlesImage}
            alt="About Du Hương"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-5">
          <h1 className="font-cormorant text-5xl md:text-7xl lg:text-8xl font-normal text-white tracking-wide drop-shadow-lg">
            Về Du Hương
          </h1>
        </div>
      </section>

      {/* Slogan Section */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#1a1510' }}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(ellipse at 30% 50%, #c8a97e 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, #8b6e4e 0%, transparent 60%)'
        }} />
        <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
          <Reveal>
            <div className="mb-4" style={{ color: '#c8a97e', fontSize: '0.8rem', letterSpacing: '0.4em', textTransform: 'uppercase', fontFamily: 'var(--font-body, sans-serif)' }}>
              Du Hương
            </div>
            <h2 className="font-cormorant text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-5" style={{ letterSpacing: '0.02em' }}>
              "The scent of healing."
            </h2>
            <p className="font-cormorant text-xl md:text-2xl italic" style={{ color: '#c8a97e', letterSpacing: '0.05em' }}>
              Mùi hương của sự chữa lành.
            </p>
            <div className="mt-8 mx-auto" style={{ width: '60px', height: '1px', backgroundColor: '#c8a97e', opacity: 0.6 }} />
          </Reveal>
        </div>
      </section>

      {/* Name Meaning Section */}
      <section className="py-24" style={{ backgroundColor: '#f8f5f0' }}>
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="text-center mb-16">
              <span style={{ color: '#c8a97e', fontSize: '0.75rem', letterSpacing: '0.35em', textTransform: 'uppercase' }}>Câu chuyện tên gọi</span>
              <h2 className="font-cormorant text-4xl md:text-5xl font-light text-gray-900 mt-3">
                Ý nghĩa của <em style={{ color: '#8b6e4e' }}>Du Hương</em>
              </h2>
            </div>
          </Reveal>

          {/* Du meanings - stacked cards */}
          <div className="space-y-6 mb-16">

            {/* Phiêu Du */}
            <Reveal>
              <div className="group relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #fff 0%, #faf6f0 100%)', boxShadow: '0 4px 30px rgba(139,110,78,0.08)' }}>
                <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-3xl" style={{ background: 'linear-gradient(180deg, #c8a97e, #8b6e4e)' }} />
                <div className="flex flex-col md:flex-row items-start gap-6 p-8 md:p-10 pl-10 md:pl-12">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm" style={{ background: 'linear-gradient(135deg, #f5ede0, #e8d5b8)' }}>
                      🪂
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-cormorant text-3xl md:text-4xl font-semibold" style={{ color: '#1a1510' }}>"Du"</span>
                      <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#c8a97e' }}>là Phiêu du</span>
                    </div>
                    <p className="leading-[1.9] text-sm md:text-base" style={{ color: 'rgba(26,21,16,0.72)' }}>
                      Mùi hương ấy giống như một chiếc khinh khí cầu vô hình, nhẹ nhàng nhấc bổng tâm trí bạn ra khỏi căn phòng ngột ngạt, đưa bạn tìm về một vùng ký ức bình yên — có thể là một buổi chiều ngập nắng, một góc rừng thông Đà Lạt sau cơn mưa, hay đơn giản là cảm giác an yên sâu thẳm bên trong tâm hồn mà bấy lâu nay bạn bỏ lỡ.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Dụ hoặc */}
            <Reveal>
              <div className="group relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #fff 0%, #faf6f0 100%)', boxShadow: '0 4px 30px rgba(139,110,78,0.08)' }}>
                <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-3xl" style={{ background: 'linear-gradient(180deg, #8b6e4e, #6b5340)' }} />
                <div className="flex flex-col md:flex-row items-start gap-6 p-8 md:p-10 pl-10 md:pl-12">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm" style={{ background: 'linear-gradient(135deg, #f5ede0, #e8d5b8)' }}>
                      🕯️
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-cormorant text-3xl md:text-4xl font-semibold" style={{ color: '#1a1510' }}>"Du"</span>
                      <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#8b6e4e' }}>là Dụ hoặc</span>
                    </div>
                    <p className="leading-[1.9] text-sm md:text-base" style={{ color: 'rgba(26,21,16,0.72)' }}>
                      Đó không phải là sự mê hoặc hào nhoáng, ồn ào. Đó là cái chạm rất khẽ của mùi hương, nhẹ nhàng "dụ" bạn hãy đặt chiếc điện thoại xuống, "dụ" bạn chậm lại một nhịp, ngồi yên và lắng nghe chính nhịp thở của mình.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Dư vị */}
            <Reveal>
              <div className="group relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #fff 0%, #faf6f0 100%)', boxShadow: '0 4px 30px rgba(139,110,78,0.08)' }}>
                <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-3xl" style={{ background: 'linear-gradient(180deg, #6b5340, #4a3828)' }} />
                <div className="flex flex-col md:flex-row items-start gap-6 p-8 md:p-10 pl-10 md:pl-12">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm" style={{ background: 'linear-gradient(135deg, #f5ede0, #e8d5b8)' }}>
                      🌙
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-3">
                      <span className="font-cormorant text-3xl md:text-4xl font-semibold" style={{ color: '#1a1510' }}>"Du"</span>
                      <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#6b5340' }}>là Dư vị</span>
                    </div>
                    <p className="leading-[1.9] text-sm md:text-base" style={{ color: 'rgba(26,21,16,0.72)' }}>
                      Khi bạn thổi tắt nến để đi ngủ, ánh lửa có thể lịm đi, nhưng sự ấm áp và bình yên thì vẫn dư lại, vương vấn trong căn phòng, vỗ về bạn vào một giấc ngủ thật sâu và ngon giấc.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hương meaning - feature card */}
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1510 0%, #2d2018 100%)' }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(ellipse at 80% 20%, #c8a97e 0%, transparent 50%)' }} />
              <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0 text-center">
                  <div className="font-cormorant text-8xl md:text-9xl font-light text-white opacity-10 select-none absolute top-4 left-8 hidden md:block">Hương</div>
                  <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl" style={{ background: 'rgba(200,169,126,0.15)', border: '1px solid rgba(200,169,126,0.3)' }}>
                    🌸
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-baseline gap-3 mb-4 justify-center md:justify-start">
                    <span className="font-cormorant text-4xl md:text-5xl font-semibold text-white">"Hương"</span>
                  </div>
                  <p className="leading-[1.9] text-sm md:text-base" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    Không chỉ là mùi thơm sáp dừa thuần khiết, mà là <span style={{ color: '#c8a97e' }}>chất dẫn cảm xúc</span> giúp định hướng tâm hồn quay về với sự an yên.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Coconut Wax */}
      <section className="py-20" style={{ backgroundColor: 'var(--secondary)' }}>
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-center mb-8">
              Tại sao là sáp dừa?
            </h2>
            <div className="space-y-6 text-sm leading-relaxed" style={{ color: 'rgba(26,21,16,0.75)' }}>
              <p>
                Phần lớn nến thị trường dùng paraffin — phụ phẩm của dầu mỏ. Khi đốt, paraffin thải ra benzene, toluene và những hạt muội không tốt cho phổi, nhất là trong phòng kín.
              </p>
              <p>
                Sáp dừa thì khác. Sạch hơn, cháy chậm hơn 50%, ánh nến vàng ấm thay vì xám lạnh. Quan trọng nhất: Việt Nam có dừa. Chúng tôi không cần nhập sáp đậu nành từ Mỹ hay sáp ong từ châu Âu nữa.
              </p>
              <p>
                Công thức D'Hug là <strong>60% sáp dừa + 40% sáp đậu nành</strong> — tỷ lệ vàng cho cả độ giữ hương lẫn ánh nến đẹp.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20" style={{ backgroundColor: 'var(--secondary)' }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-medium text-center mb-12">
              Giá Trị Của Chúng Tôi
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: '🌿',
                  title: 'Thuần Tự Nhiên',
                  desc: 'Sáp dừa, sáp đậu nành, tinh dầu nguyên chất. Không paraffin, không chì, không độc tố.'
                },
                {
                  icon: '🧵',
                  title: 'Thủ Công Từng Mẻ',
                  desc: 'Mỗi mẻ 30–50 chiếc, đổ tay tại xưởng nhỏ ở Bến Tre. Không sản xuất hàng loạt.'
                },
                {
                  icon: '🌾',
                  title: 'Ủng Hộ Nông Sản Việt',
                  desc: 'Sáp dừa lấy trực tiếp từ vùng nguyên liệu Bến Tre, giúp tăng giá trị cho người trồng dừa.'
                },
                {
                  icon: '🎁',
                  title: 'Bao Bì Bền Vững',
                  desc: 'Hộp giấy tái chế, ly gốm dùng lại được. Ít rác hơn, đẹp hơn.'
                }
              ].map((val, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl p-8 shadow-soft bg-card transition hover:shadow-hover"
                >
                  <div className="text-2xl mb-4">{val.icon}</div>
                  <h3 className="font-display text-lg font-semibold mb-2">{val.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(26,21,16,0.7)' }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 text-center">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl font-medium mb-4">
              Bắt đầu hành trình hương của bạn
            </h2>
            <p className="text-sm mb-8" style={{ color: 'rgba(26,21,16,0.75)' }}>
              Chưa biết chọn mùi nào? Làm trắc nghiệm 3 câu hoặc khám phá toàn bộ cửa hàng.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/quiz"
                className="rounded-full px-8 py-3.5 text-sm font-medium transition hover:opacity-90"
                style={{ backgroundColor: 'var(--sage)', color: 'var(--background)' }}
              >
                Tìm Mùi Hương
              </Link>
              <Link
                to="/shop"
                className="rounded-full px-8 py-3.5 text-sm font-medium transition border hover:bg-secondary"
                style={{ borderColor: 'var(--border)', color: 'var(--foreground)' }}
              >
                Xem Cửa Hàng
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}
