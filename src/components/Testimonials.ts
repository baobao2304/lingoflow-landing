export function Testimonials(): string {
  const reviews = [
    {
      name: 'Minh Anh',
      role: 'Sinh viên ĐH Ngoại Thương',
      avatar: 'MA',
      color: 'bg-brand-100 text-brand-700',
      text: 'Mình đã thử rất nhiều app học tiếng Anh nhưng LingoFlow là app duy nhất mình dùng được hơn 3 tháng liên tục. AI chấm phát âm siêu chính xác!',
      rating: 5,
    },
    {
      name: 'Tuấn Hưng',
      role: 'Software Engineer',
      avatar: 'TH',
      color: 'bg-purple-100 text-purple-700',
      text: 'Mỗi ngày mình chỉ cần 15 phút trên tàu điện đi làm. Sau 2 tháng, điểm TOEIC Speaking của mình tăng từ 120 lên 160. Không thể tin được!',
      rating: 5,
    },
    {
      name: 'Lan Phương',
      role: 'Marketing Manager',
      avatar: 'LP',
      color: 'bg-green-100 text-green-700',
      text: 'Tính năng AI cá nhân hóa cực kỳ thông minh. Nó biết chính xác mình yếu phần nào và tập trung vào đó. Tiết kiệm thời gian hơn hẳn học ở trung tâm.',
      rating: 5,
    },
  ]

  const cards = reviews.map((r, i) => `
    <div class="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 reveal animation-delay-${i * 200}">
      <div class="flex items-center gap-1.5 mb-4">
        ${Array.from({length: 5}).map(() => '<svg width="18" height="18" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>').join('')}
      </div>
      <p class="text-gray-700 leading-relaxed mb-6">"${r.text}"</p>
      <div class="flex items-center gap-3 pt-4 border-t border-gray-50">
        <div class="w-10 h-10 ${r.color} rounded-xl flex items-center justify-center font-bold text-sm">${r.avatar}</div>
        <div>
          <div class="font-semibold text-gray-900 text-sm">${r.name}</div>
          <div class="text-xs text-gray-400">${r.role}</div>
        </div>
      </div>
    </div>
  `).join('')

  return `
  <section id="testimonials" class="py-20 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-16">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4 reveal">
          💬 Người dùng nói gì
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight reveal animation-delay-200">
          Được yêu thích bởi<br/>
          <span class="text-gradient">50,000+ người học</span>
        </h2>
      </div>

      <!-- Testimonial cards -->
      <div class="grid md:grid-cols-3 gap-6 lg:gap-8">
        ${cards}
      </div>

      <!-- Stats row -->
      <div class="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto text-center reveal">
        <div>
          <div class="text-3xl lg:text-4xl font-extrabold text-gradient">50K+</div>
          <div class="text-sm text-gray-500 mt-1">Người dùng</div>
        </div>
        <div>
          <div class="text-3xl lg:text-4xl font-extrabold text-gradient">4.9</div>
          <div class="text-sm text-gray-500 mt-1">Đánh giá trung bình</div>
        </div>
        <div>
          <div class="text-3xl lg:text-4xl font-extrabold text-gradient">15</div>
          <div class="text-sm text-gray-500 mt-1">Phút mỗi ngày</div>
        </div>
        <div>
          <div class="text-3xl lg:text-4xl font-extrabold text-gradient">94%</div>
          <div class="text-sm text-gray-500 mt-1">Cải thiện sau 3 tháng</div>
        </div>
      </div>
    </div>
  </section>`
}