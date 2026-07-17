export function Pricing(): string {
  const plans = [
    {
      name: 'Miễn phí',
      price: '0đ',
      period: 'mãi mãi',
      desc: 'Trải nghiệm cơ bản, hoàn hảo để bắt đầu.',
      features: [
        '5 bài học mỗi ngày',
        'Từ vựng cơ bản',
        'Theo dõi streak',
        'Quảng cáo hỗ trợ',
      ],
      cta: 'Bắt đầu miễn phí',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '79.000đ',
      period: 'tháng',
      desc: 'Trải nghiệm đầy đủ, không giới hạn.',
      features: [
        'Không giới hạn bài học',
        'AI cá nhân hóa toàn diện',
        'Luyện nói với AI',
        'Kho nội dung Premium',
        'Không quảng cáo',
        'Thống kê chi tiết',
      ],
      cta: 'Dùng thử 7 ngày miễn phí',
      highlighted: true,
    },
    {
      name: 'Family',
      price: '149.000đ',
      period: 'tháng',
      desc: 'Cho cả gia đình cùng học.',
      features: [
        'Tối đa 4 tài khoản',
        'Tất cả tính năng Pro',
        'Báo cáo cho phụ huynh',
        'Chế độ trẻ em',
        'Hỗ trợ ưu tiên',
      ],
      cta: 'Dùng thử 7 ngày miễn phí',
      highlighted: false,
    },
  ]

  const cards = plans.map((p, i) => `
    <div class="relative bg-white rounded-3xl p-8 border ${p.highlighted ? 'border-brand-500 shadow-2xl shadow-brand-500/10 scale-105' : 'border-gray-100 shadow-sm'} reveal animation-delay-${i * 200}">
      ${p.highlighted ? '<div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">Phổ biến nhất</div>' : ''}
      <h3 class="text-xl font-bold text-gray-900">${p.name}</h3>
      <p class="text-sm text-gray-500 mt-1">${p.desc}</p>
      <div class="mt-6 mb-6">
        <span class="text-4xl font-extrabold text-gray-900">${p.price}</span>
        <span class="text-gray-500">/${p.period}</span>
      </div>
      <a href="#download" class="block w-full py-3.5 rounded-xl text-center font-semibold transition-all ${p.highlighted ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/25' : 'bg-gray-50 text-gray-800 hover:bg-gray-100 border border-gray-200'}">
        ${p.cta}
      </a>
      <ul class="mt-6 space-y-3">
        ${p.features.map(f => `
          <li class="flex items-start gap-3 text-sm text-gray-600">
            <svg class="w-5 h-5 text-green-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            ${f}
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('')

  return `
  <section id="pricing" class="py-20 lg:py-32 bg-gray-50 relative overflow-hidden">
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.05),transparent_70%)]"></div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-16">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4 reveal">
          💰 Bảng giá
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight reveal animation-delay-200">
          Đầu tư cho<br/>
          <span class="text-gradient">tương lai của bạn</span>
        </h2>
        <p class="mt-4 text-lg text-gray-500 reveal animation-delay-400">
          Rẻ hơn 1 ly cà phê mỗi ngày. Dùng thử miễn phí, hủy bất cứ lúc nào.
        </p>
      </div>

      <!-- Pricing cards -->
      <div class="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
        ${cards}
      </div>

      <p class="text-center text-sm text-gray-400 mt-8 reveal">
        🔒 Thanh toán an toàn qua App Store & Google Play. Hủy bất cứ lúc nào.
      </p>
    </div>
  </section>`
}