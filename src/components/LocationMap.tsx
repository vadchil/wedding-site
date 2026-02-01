import { WEDDING_DATA } from '../utils/constants';

export const LocationMap = () => {
  const { location } = WEDDING_DATA;

  return (
    <section id="location" className="py-20 md:py-28 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            PETA
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent">Temukan Kami</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden shadow-lg h-96 md:h-full md:min-h-96">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen={true}
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyA6bBY_wG5hZrVkuXYFmhPbQMFvnO8sKNA&q=${encodeURIComponent(location.address)}`}
            ></iframe>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-elegant text-3xl md:text-4xl text-accent mb-6">
              {location.name}
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-primary font-sans font-semibold mb-2">Alamat</p>
                <p className="text-gray-600 font-sans leading-relaxed">
                  {location.address}
                </p>
              </div>

              <div>
                <p className="text-primary font-sans font-semibold mb-2">Kontak</p>
                <a
                  href={`tel:${location.phone}`}
                  className="text-primary hover:text-accent transition-colors font-sans"
                >
                  {location.phone}
                </a>
              </div>

              <div>
                <p className="text-primary font-sans font-semibold mb-2">Koordinat</p>
                <p className="text-gray-600 font-sans">
                  {location.lat}, {location.lng}
                </p>
              </div>

              <a
                href={location.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary hover:bg-accent text-white font-sans font-semibold px-8 py-3 rounded-full transition-all duration-300 mt-4"
              >
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
