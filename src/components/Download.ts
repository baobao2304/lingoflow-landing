export function Download(): string {
  return `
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
  </section>`
}