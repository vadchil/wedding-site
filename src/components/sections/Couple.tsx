import { WEDDING_DATA } from '../../utils/constants';

export const Couple = () => {
  const { bride, groom } = WEDDING_DATA;

  const PersonCard = ({ name, nickname, age, bio, instagram, isGroom }: any) => (
    <div className={`flex flex-col md:flex-row items-center gap-6 md:gap-8 ${isGroom ? 'md:flex-row-reverse' : ''}`}>
      <div className="flex-1 w-full">
        <div className="relative w-48 h-48 md:w-80 md:h-80 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl transform -rotate-6 opacity-20"></div>
          <div className="absolute inset-4 bg-gradient-to-br from-secondary to-light rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={`https://images.unsplash.com/photo-${isGroom ? '1507003957' : '1494790108016-08f151fbb629'}?w=400&h=500&fit=crop`}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 text-center md:text-left w-full md:w-auto">
        <p className="text-primary font-sans font-semibold text-xs md:text-sm tracking-widest mb-2">
          {isGroom ? 'PENGANTIN PRIA' : 'PENGANTIN WANITA'}
        </p>
        <h3 className="font-elegant text-3xl md:text-5xl text-accent mb-2">{name}</h3>
        <p className="text-primary font-sans font-medium text-base md:text-lg mb-4">"{nickname}"</p>
        <p className="text-gray-600 font-sans text-xs md:text-base mb-4 leading-relaxed">
          {bio}
        </p>
        <p className="text-gray-500 font-sans text-xs md:text-sm mb-6">{age} tahun</p>

        <div className="flex justify-center md:justify-start gap-6 text-gray-500 font-sans text-xs md:text-sm">
          <a href="#" className="text-primary hover:text-accent transition-colors">
            {instagram}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <section id="couple" className="py-20 md:py-28 px-4 bg-gradient-to-br from-light to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            MENGENAL KAMI
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent mb-4">
            Pasangan Bahagia
          </h2>
          <p className="text-gray-600 font-sans text-base max-w-2xl mx-auto">
            Dua orang yang berkomitmen untuk membangun kehidupan yang penuh kasih sayang dan kebahagiaan
          </p>
        </div>

        <div className="space-y-20">
          <PersonCard {...bride} isGroom={false} />
          <PersonCard {...groom} isGroom={true} />
        </div>

        <div className="mt-16 pt-16 border-t border-primary border-opacity-20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="font-elegant text-5xl text-primary mb-2">2024</p>
              <p className="text-gray-600 font-sans">Tahun Bertemu</p>
            </div>
            <div>
              <p className="font-elegant text-5xl text-primary mb-2">❤️</p>
              <p className="text-gray-600 font-sans">Cinta Sejati</p>
            </div>
            <div>
              <p className="font-elegant text-5xl text-primary mb-2">26</p>
              <p className="text-gray-600 font-sans">Juni 2026</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
