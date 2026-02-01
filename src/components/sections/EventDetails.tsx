import { WEDDING_DATA } from '../../utils/constants';
import { FaClock, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export const EventDetails = () => {
  const { schedule, location } = WEDDING_DATA;

  const EventCard = ({ title, date, time, eventLocation }: any) => (
    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-primary">
      <h3 className="font-elegant text-3xl md:text-4xl text-accent mb-6">{title}</h3>

      <div className="space-y-4">
        <div className="flex items-center gap-4 text-gray-600">
          <FaClock className="text-primary text-lg flex-shrink-0" />
          <div>
            <p className="font-sans font-semibold text-accent">{date}</p>
            <p className="font-sans text-sm">{time}</p>
          </div>
        </div>

        <div className="flex items-start gap-4 text-gray-600">
          <FaMapMarkerAlt className="text-primary text-lg flex-shrink-0 mt-1" />
          <p className="font-sans">{eventLocation}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="events" className="py-20 md:py-28 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            ACARA
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent mb-4">
            Jadwal Acara
          </h2>
          <p className="text-gray-600 font-sans">
            Harap hadir tepat waktu untuk menghormati momen spesial kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <EventCard
            title="Upacara Akad Nikah"
            date={schedule.akad.date}
            time={schedule.akad.time}
            eventLocation={schedule.akad.location}
          />
          <EventCard
            title="Resepsi Pernikahan"
            date={schedule.reception.date}
            time={schedule.reception.time}
            eventLocation={schedule.reception.location}
          />
        </div>

        {/* Location Card */}
        <div className="bg-gradient-to-br from-secondary to-light rounded-3xl p-8 md:p-10 border border-primary border-opacity-20">
          <h3 className="font-elegant text-3xl text-accent mb-6">Lokasi Acara</h3>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-primary text-xl flex-shrink-0 mt-1" />
              <div>
                <p className="font-sans font-semibold text-accent text-lg">{location.name}</p>
                <p className="font-sans text-gray-600 mt-1">{location.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaPhone className="text-primary text-lg" />
              <a href={`tel:${location.phone}`} className="font-sans text-primary hover:text-accent">
                {location.phone}
              </a>
            </div>
          </div>

          <a
            href={location.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary hover:bg-accent text-white font-sans font-semibold px-8 py-3 rounded-full transition-all duration-300"
          >
            Lihat di Maps
          </a>
        </div>
      </div>
    </section>
  );
};
