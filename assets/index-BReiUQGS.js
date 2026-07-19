var e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=e((()=>{}));function r(){return`
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-2.5 group">
          <div class="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-brand-500/25 group-hover:scale-105 transition-transform">
            L
          </div>
          <span class="text-xl font-extrabold text-gray-900">Lingo<span class="text-brand-600">Flow</span></span>
        </a>

        <!-- Desktop nav -->
        <div class="hidden lg:flex items-center gap-8">
          <a href="#features" class="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Tính năng</a>
          <a href="#how-it-works" class="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Cách hoạt động</a>
          <a href="#testimonials" class="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Đánh giá</a>
          <a href="#pricing" class="text-sm font-medium text-gray-600 hover:text-brand-600 transition-colors">Bảng giá</a>
          <a href="#download" class="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-full hover:bg-brand-700 transition-all hover:shadow-lg hover:shadow-brand-500/25">
            Tải app miễn phí
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </a>
        </div>

        <!-- Mobile menu button -->
        <button id="menu-btn" class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div id="mobile-menu" class="hidden lg:hidden pb-4">
        <div class="glass rounded-2xl p-4 space-y-3">
          <a href="#features" class="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 rounded-xl transition-colors">Tính năng</a>
          <a href="#how-it-works" class="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 rounded-xl transition-colors">Cách hoạt động</a>
          <a href="#testimonials" class="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 rounded-xl transition-colors">Đánh giá</a>
          <a href="#pricing" class="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 rounded-xl transition-colors">Bảng giá</a>
          <a href="#download" class="block px-4 py-2.5 text-sm font-semibold text-white bg-brand-600 rounded-xl text-center hover:bg-brand-700 transition-colors">Tải app miễn phí</a>
        </div>
      </div>
    </div>
  </nav>`}var i=e((()=>{}));function a(){return`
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
  </section>`}var o=e((()=>{}));function s(){return`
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
        ${[{icon:`🧠`,title:`AI cá nhân hóa`,desc:`Công nghệ AI phân tích điểm mạnh, điểm yếu của bạn và tạo lộ trình học riêng biệt, tối ưu hóa từng phút học.`,color:`from-brand-500 to-brand-600`,bg:`bg-brand-50`},{icon:`🔄`,title:`Spaced Repetition`,desc:`Thuật toán lặp lại ngắt quãng thông minh giúp bạn ghi nhớ từ vựng lâu gấp 3 lần so với phương pháp truyền thống.`,color:`from-purple-500 to-purple-600`,bg:`bg-purple-50`},{icon:`🎤`,title:`Luyện nói với AI`,desc:`Công nghệ nhận diện giọng nói AI chấm điểm phát âm chính xác đến từng âm tiết, giúp bạn nói chuẩn như người bản xứ.`,color:`from-orange-500 to-orange-600`,bg:`bg-orange-50`},{icon:`📊`,title:`Theo dõi tiến độ`,desc:`Dashboard trực quan hiển thị tiến bộ hàng ngày, streak học tập, và dự đoán trình độ theo thời gian thực.`,color:`from-green-500 to-green-600`,bg:`bg-green-50`},{icon:`🎮`,title:`Gamification`,desc:`Học mà như chơi với hệ thống điểm, huy hiệu, bảng xếp hạng. Duy trì động lực mỗi ngày cùng bạn bè.`,color:`from-pink-500 to-pink-600`,bg:`bg-pink-50`},{icon:`📚`,title:`Kho nội dung khổng lồ`,desc:`Hơn 10,000 bài học từ cơ bản đến nâng cao: IELTS, TOEIC, giao tiếp, Business English — tất cả trong một app.`,color:`from-cyan-500 to-cyan-600`,bg:`bg-cyan-50`}].map((e,t)=>`
    <div class="group relative bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-brand-200 shadow-sm hover:shadow-xl transition-all duration-300 reveal animation-delay-${t%3*200}">
      <div class="w-14 h-14 ${e.bg} rounded-2xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
        ${e.icon}
      </div>
      <h3 class="text-xl font-bold text-gray-900 mb-3">${e.title}</h3>
      <p class="text-gray-600 leading-relaxed">${e.desc}</p>
      <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${e.color} opacity-[0.03] rounded-bl-[100px] group-hover:opacity-[0.06] transition-opacity"></div>
    </div>
  `).join(``)}
      </div>
    </div>
  </section>`}var c=e((()=>{}));function l(){let e=[{step:`01`,title:`Kiểm tra trình độ`,desc:`Làm bài test nhanh 5 phút để AI đánh giá chính xác trình độ hiện tại của bạn.`,icon:`📋`},{step:`02`,title:`Nhận lộ trình cá nhân`,desc:`AI tạo lộ trình học riêng, tập trung vào kỹ năng bạn cần cải thiện nhất.`,icon:`🎯`},{step:`03`,title:`Học mỗi ngày 15 phút`,desc:`Bài học ngắn gọn, hiệu quả, được thiết kế để duy trì thói quen học tập.`,icon:`⏱️`},{step:`04`,title:`Theo dõi & nâng cấp`,desc:`Dashboard hiển thị tiến bộ. AI liên tục điều chỉnh lộ trình khi bạn tiến bộ.`,icon:`🚀`}];return`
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
          ${e.map((t,n)=>`
    <div class="group relative flex gap-6 reveal animation-delay-${n*200}">
      <div class="flex flex-col items-center">
        <div class="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg shadow-brand-500/25 group-hover:scale-110 transition-transform">
          ${t.icon}
        </div>
        ${n<e.length-1?`<div class="w-0.5 flex-1 bg-brand-100 mt-3 mb-3"></div>`:``}
      </div>
      <div class="pb-12">
        <span class="text-xs font-bold text-brand-500 uppercase tracking-widest">Bước ${t.step}</span>
        <h3 class="text-xl font-bold text-gray-900 mt-1 mb-2">${t.title}</h3>
        <p class="text-gray-600 leading-relaxed">${t.desc}</p>
      </div>
    </div>
  `).join(``)}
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
  </section>`}var u=e((()=>{}));function d(){return`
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
        ${[{name:`Minh Anh`,role:`Sinh viên ĐH Ngoại Thương`,avatar:`MA`,color:`bg-brand-100 text-brand-700`,text:`Mình đã thử rất nhiều app học tiếng Anh nhưng LingoFlow là app duy nhất mình dùng được hơn 3 tháng liên tục. AI chấm phát âm siêu chính xác!`,rating:5},{name:`Tuấn Hưng`,role:`Software Engineer`,avatar:`TH`,color:`bg-purple-100 text-purple-700`,text:`Mỗi ngày mình chỉ cần 15 phút trên tàu điện đi làm. Sau 2 tháng, điểm TOEIC Speaking của mình tăng từ 120 lên 160. Không thể tin được!`,rating:5},{name:`Lan Phương`,role:`Marketing Manager`,avatar:`LP`,color:`bg-green-100 text-green-700`,text:`Tính năng AI cá nhân hóa cực kỳ thông minh. Nó biết chính xác mình yếu phần nào và tập trung vào đó. Tiết kiệm thời gian hơn hẳn học ở trung tâm.`,rating:5}].map((e,t)=>`
    <div class="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 reveal animation-delay-${t*200}">
      <div class="flex items-center gap-1.5 mb-4">
        ${Array.from({length:5}).map(()=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`).join(``)}
      </div>
      <p class="text-gray-700 leading-relaxed mb-6">"${e.text}"</p>
      <div class="flex items-center gap-3 pt-4 border-t border-gray-50">
        <div class="w-10 h-10 ${e.color} rounded-xl flex items-center justify-center font-bold text-sm">${e.avatar}</div>
        <div>
          <div class="font-semibold text-gray-900 text-sm">${e.name}</div>
          <div class="text-xs text-gray-400">${e.role}</div>
        </div>
      </div>
    </div>
  `).join(``)}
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
  </section>`}var f=e((()=>{}));function p(){return`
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
        ${[{name:`Miễn phí`,price:`0đ`,period:`mãi mãi`,desc:`Trải nghiệm cơ bản, hoàn hảo để bắt đầu.`,features:[`5 bài học mỗi ngày`,`Từ vựng cơ bản`,`Theo dõi streak`,`Quảng cáo hỗ trợ`],cta:`Bắt đầu miễn phí`,highlighted:!1},{name:`Pro`,price:`79.000đ`,period:`tháng`,desc:`Trải nghiệm đầy đủ, không giới hạn.`,features:[`Không giới hạn bài học`,`AI cá nhân hóa toàn diện`,`Luyện nói với AI`,`Kho nội dung Premium`,`Không quảng cáo`,`Thống kê chi tiết`],cta:`Dùng thử 7 ngày miễn phí`,highlighted:!0},{name:`Family`,price:`149.000đ`,period:`tháng`,desc:`Cho cả gia đình cùng học.`,features:[`Tối đa 4 tài khoản`,`Tất cả tính năng Pro`,`Báo cáo cho phụ huynh`,`Chế độ trẻ em`,`Hỗ trợ ưu tiên`],cta:`Dùng thử 7 ngày miễn phí`,highlighted:!1}].map((e,t)=>`
    <div class="relative bg-white rounded-3xl p-8 border ${e.highlighted?`border-brand-500 shadow-2xl shadow-brand-500/10 scale-105`:`border-gray-100 shadow-sm`} reveal animation-delay-${t*200}">
      ${e.highlighted?`<div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">Phổ biến nhất</div>`:``}
      <h3 class="text-xl font-bold text-gray-900">${e.name}</h3>
      <p class="text-sm text-gray-500 mt-1">${e.desc}</p>
      <div class="mt-6 mb-6">
        <span class="text-4xl font-extrabold text-gray-900">${e.price}</span>
        <span class="text-gray-500">/${e.period}</span>
      </div>
      <a href="#download" class="block w-full py-3.5 rounded-xl text-center font-semibold transition-all ${e.highlighted?`bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/25`:`bg-gray-50 text-gray-800 hover:bg-gray-100 border border-gray-200`}">
        ${e.cta}
      </a>
      <ul class="mt-6 space-y-3">
        ${e.features.map(e=>`
          <li class="flex items-start gap-3 text-sm text-gray-600">
            <svg class="w-5 h-5 text-green-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            ${e}
          </li>
        `).join(``)}
      </ul>
    </div>
  `).join(``)}
      </div>

      <p class="text-center text-sm text-gray-400 mt-8 reveal">
        🔒 Thanh toán an toàn qua App Store & Google Play. Hủy bất cứ lúc nào.
      </p>
    </div>
  </section>`}var m=e((()=>{}));function h(){return`
  <section id="download" class="py-20 lg:py-32 relative overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-brand-950">
      <div class="absolute top-0 left-1/4 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto">
        <span class="inline-block px-4 py-1.5 bg-white/10 text-brand-200 text-sm font-semibold rounded-full border border-white/10 mb-6 reveal">
          📲 Tải app ngay
        </span>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight reveal animation-delay-200">
          Sẵn sàng<br/>
          <span class="text-gradient">lên trình tiếng Anh?</span>
        </h2>
        <p class="mt-4 text-lg text-gray-300 leading-relaxed reveal animation-delay-400">
          Tải LingoFlow miễn phí trên App Store hoặc Google Play. Dùng thử Pro 7 ngày — không ràng buộc.
        </p>

        <!-- Download buttons -->
        <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 reveal animation-delay-600">
          <a href="#" class="group flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-white/10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.45C4.25 16.97 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.67 11.95 6.59C11.8 5.46 12.36 4.26 13 3.5Z"/></svg>
            <div class="text-left">
              <div class="text-xs">Tải trên</div>
              <div class="text-lg font-bold leading-tight">App Store</div>
            </div>
          </a>
          <a href="#" class="group flex items-center gap-3 bg-white text-gray-900 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-100 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-white/10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>
            <div class="text-left">
              <div class="text-xs">Tải trên</div>
              <div class="text-lg font-bold leading-tight">Google Play</div>
            </div>
          </a>
        </div>

        <!-- QR placeholder -->
        <div class="mt-12 reveal animation-delay-600">
          <div class="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
            Quét QR để tải ngay
          </div>
        </div>
      </div>
    </div>
  </section>`}var g=e((()=>{}));function _(){return`
  <footer class="bg-gray-50 border-t border-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <a href="#" class="flex items-center gap-2.5 mb-4">
            <div class="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">L</div>
            <span class="text-xl font-extrabold text-gray-900">Lingo<span class="text-brand-600">Flow</span></span>
          </a>
          <p class="text-sm text-gray-500 leading-relaxed max-w-xs">
            Ứng dụng học tiếng Anh thông minh với AI. Học ít, nhớ lâu, tiến bộ nhanh.
          </p>
          <div class="mt-4 flex items-center gap-3">
            <a href="#" class="w-9 h-9 bg-gray-200 hover:bg-brand-100 rounded-lg flex items-center justify-center text-gray-600 hover:text-brand-600 transition-colors" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" class="w-9 h-9 bg-gray-200 hover:bg-brand-100 rounded-lg flex items-center justify-center text-gray-600 hover:text-brand-600 transition-colors" aria-label="TikTok">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            </a>
            <a href="#" class="w-9 h-9 bg-gray-200 hover:bg-brand-100 rounded-lg flex items-center justify-center text-gray-600 hover:text-brand-600 transition-colors" aria-label="YouTube">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-4">Sản phẩm</h4>
          <ul class="space-y-2.5">
            <li><a href="#features" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Tính năng</a></li>
            <li><a href="#pricing" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Bảng giá</a></li>
            <li><a href="#download" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Tải app</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Cập nhật</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-4">Công ty</h4>
          <ul class="space-y-2.5">
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Về chúng tôi</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Blog</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Tuyển dụng</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Liên hệ</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-sm font-semibold text-gray-900 mb-4">Hỗ trợ</h4>
          <ul class="space-y-2.5">
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Trung tâm trợ giúp</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Điều khoản</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">Chính sách bảo mật</a></li>
            <li><a href="#" class="text-sm text-gray-500 hover:text-brand-600 transition-colors">FAQ</a></li>
          </ul>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-gray-400">© 2026 LingoFlow. All rights reserved.</p>
        <div class="flex items-center gap-2 text-sm text-gray-400">
          <span>🇻🇳</span>
          <span>Made with ❤️ in Vietnam</span>
        </div>
      </div>
    </div>
  </footer>`}var v=e((()=>{}));function y(e){e.innerHTML=`
    ${r()}
    <main>
      ${a()}
      ${s()}
      ${l()}
      ${d()}
      ${p()}
      ${h()}
    </main>
    ${_()}
  `;let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`animate-fade-in-up`),t.unobserve(e.target))})},{threshold:.1});document.querySelectorAll(`.reveal`).forEach(e=>{t.observe(e)});let n=document.getElementById(`menu-btn`),i=document.getElementById(`mobile-menu`);n?.addEventListener(`click`,()=>{i?.classList.toggle(`hidden`)}),document.querySelectorAll(`a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault();let n=e.getAttribute(`href`);n&&(document.querySelector(n)?.scrollIntoView({behavior:`smooth`}),i?.classList.add(`hidden`))})});let o=document.getElementById(`navbar`);window.addEventListener(`scroll`,()=>{window.scrollY>50?(o?.classList.add(`glass`,`shadow-sm`),o?.classList.remove(`bg-transparent`)):(o?.classList.remove(`glass`,`shadow-sm`),o?.classList.add(`bg-transparent`))})}var b=e((()=>{i(),o(),c(),u(),f(),m(),g(),v()}));t((()=>{n(),b(),document.addEventListener(`DOMContentLoaded`,()=>{y(document.getElementById(`app`))})}))();