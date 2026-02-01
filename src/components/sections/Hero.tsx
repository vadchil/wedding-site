export const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-secondary via-light to-white flex items-center justify-center"
    >
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-primary opacity-10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent opacity-10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto animate-fade-in">
        <p className="text-primary font-sans font-semibold text-lg md:text-xl mb-4 tracking-widest">
          THE WEDDING OF
        </p>

        <h1 className="font-elegant text-5xl md:text-7xl text-accent mb-4 leading-tight">
          Siti & Ahmad
        </h1>

        <p className="text-gray-600 font-sans text-base md:text-lg mb-12 max-w-2xl mx-auto">
          Dengan hati yang penuh bahagia dan syukur kepada Allah SWT, kami mengundang
          Anda untuk hadir dalam momen istimewa kami
        </p>

        <div className="flex justify-center gap-4 md:gap-8 mb-16 flex-wrap">
          <div className="text-center">
            <div className="text-primary font-elegant text-3xl md:text-5xl mb-2">S</div>
            <p className="text-accent font-sans font-medium text-sm md:text-base">Siti Nurhaliza</p>
          </div>
          <div className="text-primary text-2xl md:text-4xl flex items-center">&</div>
          <div className="text-center">
            <div className="text-primary font-elegant text-3xl md:text-5xl mb-2">A</div>
            <p className="text-accent font-sans font-medium text-sm md:text-base">Ahmad Hidayat</p>
          </div>
        </div>

        <p className="text-gray-500 font-sans text-sm md:text-base mb-12 tracking-widest">
          15 JUNI 2026
        </p>

        {/* CTA Button */}
        <button className="bg-primary hover:bg-accent text-white font-sans font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
          Buka Undangan
        </button>
      </div>
    </section>
  );
};
