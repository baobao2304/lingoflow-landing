export function Navbar(): string {
  return `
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
  </nav>`
}