export function Footer(): string {
  return `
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
  </footer>`
}