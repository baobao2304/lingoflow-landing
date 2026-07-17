export function HowItWorks(): string {
  const steps = [
    {
      step: '01',
      title: 'Kiểm tra trình độ',
      desc: 'Làm bài test nhanh 5 phút để AI đánh giá chính xác trình độ hiện tại của bạn.',
      icon: '📋',
    },
    {
      step: '02',
      title: 'Nhận lộ trình cá nhân',
      desc: 'AI tạo lộ trình học riêng, tập trung vào kỹ năng bạn cần cải thiện nhất.',
      icon: '🎯',
    },
    {
      step: '03',
      title: 'Học mỗi ngày 15 phút',
      desc: 'Bài học ngắn gọn, hiệu quả, được thiết kế để duy trì thói quen học tập.',
      icon: '⏱️',
    },
    {
      step: '04',
      title: 'Theo dõi & nâng cấp',
      desc: 'Dashboard hiển thị tiến bộ. AI liên tục điều chỉnh lộ trình khi bạn tiến bộ.',
      icon: '🚀',
    },
  ]

  const stepsHtml = steps.map((s, i) => `
    <div class="group relative flex gap-6 reveal animation-delay-${i * 200}">
      <div class="flex flex-col items-center">
        <div class="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg shadow-brand-500/25 group-hover:scale-110 transition-transform">
          ${s.icon}
        </div>
        ${i < steps.length - 1 ? '<div class="w-0.5 flex-1 bg-brand-100 mt-3 mb-3"></div>' : ''}
      </div>
      <div class="pb-12">
        <span class="text-xs font-bold text-brand-500 uppercase tracking-widest">Bước ${s.step}</span>
        <h3 class="text-xl font-bold text-gray-900 mt-1 mb-2">${s.title}</h3>
        <p class="text-gray-600 leading-relaxed">${s.desc}</p>
      </div>
    </div>
  `).join('')

  return `
  <section id="how-it-works" class="py-20 lg:py-32 bg-gray-50 relative overflow-hidden">
    <!-- Background decoration -->
    <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-50 rounded-full -translate-y-1/2 translate-x-1/4"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-50 rounded-full translate-y-1/2 -translate-x-1/4"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <!-- Left - Steps -->
        <div>
          <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4 reveal">
            🔄 Cách hoạt động
          </span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-10 reveal animation-delay-200">
            Bắt đầu trong<br/>
            <span class="text-gradient">chưa đầy 5 phút</span>
          </h2>
          ${stepsHtml}
        </div>

        <!-- Right - Visual -->
        <div class="relative reveal animation-delay-400">
          <div class="relative mx-auto max-w-sm">
            <div class="absolute inset-0 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-3xl blur-2xl opacity-20 scale-95"></div>
            <div class="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
              <!-- Mock stats -->
              <div class="flex items-center justify-between mb-6">
                <div>
                  <div class="text-xs text-gray-400 uppercase font-semibold tracking-wider">Tiến độ tuần này</div>
                  <div class="text-2xl font-bold text-gray-900">85%</div>
                </div>
                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              </div>
              <!-- Bar chart -->
              <div class="space-y-3">
                <div>
                  <div class="flex justify-between text-xs text-gray-500 mb-1"><span>Từ mới</span><span>120/150</span></div>
                  <div class="w-full bg-gray-100 rounded-full h-2.5"><div class="bg-brand-500 rounded-full h-2.5" style="width:80%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs text-gray-500 mb-1"><span>Ngữ pháp</span><span>45/60</span></div>
                  <div class="w-full bg-gray-100 rounded-full h-2.5"><div class="bg-purple-500 rounded-full h-2.5" style="width:75%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs text-gray-500 mb-1"><span>Phát âm</span><span>28/30</span></div>
                  <div class="w-full bg-gray-100 rounded-full h-2.5"><div class="bg-green-500 rounded-full h-2.5" style="width:93%"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-xs text-gray-500 mb-1"><span>Nghe hiểu</span><span>35/50</span></div>
                  <div class="w-full bg-gray-100 rounded-full h-2.5"><div class="bg-orange-500 rounded-full h-2.5" style="width:70%"></div></div>
                </div>
              </div>
              <!-- Streak -->
              <div class="mt-6 pt-6 border-t border-gray-100 flex items-center gap-3">
                <span class="text-2xl">🔥</span>
                <div>
                  <div class="font-bold text-gray-900">12 ngày liên tiếp</div>
                  <div class="text-xs text-gray-400">Cố lên! Còn 3 ngày nữa đạt huy hiệu</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>`
}