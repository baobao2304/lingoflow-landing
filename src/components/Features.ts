export function Features(): string {
  const features = [
    {
      icon: '🧠',
      title: 'AI cá nhân hóa',
      desc: 'Công nghệ AI phân tích điểm mạnh, điểm yếu của bạn và tạo lộ trình học riêng biệt, tối ưu hóa từng phút học.',
      color: 'from-brand-500 to-brand-600',
      bg: 'bg-brand-50',
    },
    {
      icon: '🔄',
      title: 'Spaced Repetition',
      desc: 'Thuật toán lặp lại ngắt quãng thông minh giúp bạn ghi nhớ từ vựng lâu gấp 3 lần so với phương pháp truyền thống.',
      color: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: '🎤',
      title: 'Luyện nói với AI',
      desc: 'Công nghệ nhận diện giọng nói AI chấm điểm phát âm chính xác đến từng âm tiết, giúp bạn nói chuẩn như người bản xứ.',
      color: 'from-orange-500 to-orange-600',
      bg: 'bg-orange-50',
    },
    {
      icon: '📊',
      title: 'Theo dõi tiến độ',
      desc: 'Dashboard trực quan hiển thị tiến bộ hàng ngày, streak học tập, và dự đoán trình độ theo thời gian thực.',
      color: 'from-green-500 to-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: '🎮',
      title: 'Gamification',
      desc: 'Học mà như chơi với hệ thống điểm, huy hiệu, bảng xếp hạng. Duy trì động lực mỗi ngày cùng bạn bè.',
      color: 'from-pink-500 to-pink-600',
      bg: 'bg-pink-50',
    },
    {
      icon: '📚',
      title: 'Kho nội dung khổng lồ',
      desc: 'Hơn 10,000 bài học từ cơ bản đến nâng cao: IELTS, TOEIC, giao tiếp, Business English — tất cả trong một app.',
      color: 'from-cyan-500 to-cyan-600',
      bg: 'bg-cyan-50',
    },
  ]

  const cards = features.map((f, i) => `
    <div class="group relative bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-brand-200 shadow-sm hover:shadow-xl transition-all duration-300 reveal animation-delay-${(i % 3) * 200}">
      <div class="w-14 h-14 ${f.bg} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
        ${f.icon}
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-3">${f.title}</h3>
      <p class="text-gray-600 leading-relaxed">${f.desc}</p>
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${f.color} opacity-[0.03] rounded-bl-[100px] group-hover:opacity-[0.06] transition-opacity"></div>
    </div>
  `).join('')

  return `
  <section id="features" class="py-20 lg:py-32 bg-white relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
        <span class="inline-block px-4 py-1.5 bg-brand-50 text-brand-700 text-sm font-semibold rounded-full mb-4 reveal">
          ✨ Tính năng nổi bật
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight reveal animation-delay-200">
          Mọi thứ bạn cần để<br/>
          <span class="text-gradient">thành thạo tiếng Anh</span>
        </h2>
        <p class="mt-4 text-lg text-gray-500 reveal animation-delay-400">
          Được thiết kế bởi chuyên gia ngôn ngữ và kỹ sư AI hàng đầu
        </p>
      </div>

      <!-- Features grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        ${cards}
      </div>
    </div>
  </section>`
}