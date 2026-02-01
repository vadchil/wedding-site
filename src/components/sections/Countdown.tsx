import { useCountdown } from '../../hooks/useCountdown';
import { WEDDING_DATA } from '../../utils/constants';

export const Countdown = () => {
  const time = useCountdown(WEDDING_DATA.weddingDate);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center animate-scale-up">
      <div className="bg-gradient-to-br from-primary to-accent text-white rounded-2xl w-16 h-16 md:w-24 md:h-24 flex items-center justify-center">
        <span className="font-elegant text-2xl md:text-4xl font-bold">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <p className="text-accent font-sans font-semibold mt-2 md:mt-3 text-xs md:text-base">
        {label}
      </p>
    </div>
  );

  return (
    <section id="countdown" className="py-20 md:py-28 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            WAKTU MENGHITUNG MUNDUR
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent">
            Masih Sedikit Lagi
          </h2>
        </div>

        <div className="flex justify-center gap-4 md:gap-8 flex-wrap">
          <TimeUnit value={time.days} label="Hari" />
          <TimeUnit value={time.hours} label="Jam" />
          <TimeUnit value={time.minutes} label="Menit" />
          <TimeUnit value={time.seconds} label="Detik" />
        </div>

        <p className="text-center text-gray-500 font-sans mt-12 text-sm md:text-base">
          Waktu penghitungan mundur ke acara spesial kami
        </p>
      </div>
    </section>
  );
};
