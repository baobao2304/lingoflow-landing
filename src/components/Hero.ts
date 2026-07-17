export function Hero(): string {
  return `
  <section class="relative min-h-screen flex items-center bg-hero overflow-hidden pt-20">
    <!-- Background decoration -->
    <div class="absolute top-20 left-10 w-72 h-72 bg-brand-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
    <div class="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style="animation-delay: 2s;"></div>
    <div class="absolute bottom-20 left-1/3 w-96 h-96 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style="animation-delay: 4s;"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Left content -->
        <div class="text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-2 bg-brand-50 border border-brand-100 rounded-full text-brand-700 text-sm font-medium mb-6 reveal">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            🚀 Ra mắt phiên bản 2.0
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05] reveal animation-delay-200">
            <span class="text-gradient">Thành thạo</span><br/>
            <span class="text-gray-900">tiếng Anh</span>
            <span class="text-gray-900">chỉ với</span><br/>
            <span class="text-gradient">15 phút mỗi ngày</span>
          </h1>

          <p class="mt-6 text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 reveal animation-delay-400">
            LingoFlow kết hợp AI thông minh và phương pháp Spaced Repetition giúp bạn ghi nhớ từ vựng, luyện phát âm chuẩn, và giao tiếp tự tin — được cá nhân hóa theo trình độ của riêng bạn.
          </p>

          <div class="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start reveal animation-delay-600">
            <a href="#download" class="group inline-flex items-center gap-3 px-8 py-4 bg-brand-600 text-white font-semibold text-lg rounded-2xl hover:bg-brand-700 transition-all hover:shadow-2xl hover:shadow-brand-500/30 hover:-translate-y-0.5">
              Bắt đầu miễn phí
              <svg class="group-hover:translate-x-1 transition-transform" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
            <a href="#how-it-works" class="inline-flex items-center gap-2 px-6 py-4 text-gray-700 font-medium text-lg hover:text-brand-600 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              Xem demo
            </a>
          </div>

          <div class="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-500 reveal animation-delay-600">
            <div class="flex items-center gap-1.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#6366f1"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              <span>4.9</span>
              <span class="text-gray-400">(2,000+ đánh giá)</span>
            </div>
            <div class="w-px h-4 bg-gray-300"></div>
            <div class="flex items-center gap-1.5">
              <span class="font-semibold text-gray-700">50K+</span>
              <span>người dùng</span>
            </div>
          </div>
        </div>

        <!-- Right - Phone mockup -->
        <div class="relative flex justify-center lg:justify-end reveal animation-delay-400">
          <div class="relative">
            <!-- Glow behind phone -->
            <div class="absolute inset-0 bg-gradient-to-tr from-brand-500 to-purple-500 rounded-[3rem] blur-3xl opacity-20 scale-90"></div>
            <!-- Phone frame -->
            <div class="relative w-72 h-[580px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-gray-900/20">
              <div class="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                <!-- Status bar -->
                <div class="bg-brand-600 h-12 flex items-center justify-between px-6 text-white text-xs font-medium">
                  <span>9:41</span>
                  <div class="flex items-center gap-1">
                    <div class="w-4 h-4 border border-white/60 rounded-sm flex items-center justify-center text-[8px]">●●●</div>
                    <span>5G</span>
                  </div>
                </div>
                <!-- App UI mock -->
                <div class="p-5 space-y-4">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">Chào buổi sáng 👋</div>
                      <div class="text-lg font-bold text-gray-900">Ngọc Bảo</div>
                    </div>
                    <div class="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">🔥7</div>
                  </div>
                  <!-- Progress card -->
                  <div class="bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl p-4 text-white">
                    <div class="text-xs opacity-80 mb-1">Mục tiêu hôm nay</div>
                    <div class="flex items-end justify-between">
                      <div class="text-2xl font-bold">3/5</div>
                      <div class="text-xs opacity-80">bài học</div>
                    </div>
                    <div class="mt-3 w-full bg-white/20 rounded-full h-2">
                      <div class="bg-white rounded-full h-2" style="width:60%"></div>
                    </div>
                  </div>
                  <!-- Lesson cards -->
                  <div class="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
                    <div class="w-11 h-11 bg-orange-100 rounded-xl flex items-center justify-center text-xl">📝</div>
                    <div class="flex-1">
                      <div class="text-sm font-semibold">Từ vựng — Business</div>
                      <div class="text-xs text-gray-400">20 từ · 10 phút</div>
                    </div>
                    <div class="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white text-sm">▶</div>
                  </div>
                  <div class="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 border border-gray-100">
                    <div class="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center text-xl">🎧</div>
                    <div class="flex-1">
                      <div class="text-sm font-semibold">Luyện nghe — IELTS</div>
                      <div class="text-xs text-gray-400">Bài nghe · 15 phút</div>
                    </div>
                    <div class="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center text-white text-sm">▶</div>
                  </div>
                  <div class="bg-gray-50 rounded-2xl p-3 flex items-center gap-3 border border-gray-100 opacity-60">
                    <div class="w-11 h-11 bg-purple-100 rounded-xl flex items-center justify-center text-xl">💬</div>
                    <div class="flex-1">
                      <div class="text-sm font-semibold">AI Speaking</div>
                      <div class="text-xs text-gray-400">Hội thoại · 5 phút</div>
                    </div>
                    <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white text-sm">🔒</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400">
      <span class="text-xs font-medium">Cuộn xuống</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="animate-bounce"><polyline points="7 13 12 18 17 13"/><polyline points="7 6 12 11 17 6"/></svg>
    </div>
  </section>`
}