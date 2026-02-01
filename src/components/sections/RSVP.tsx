import { useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

export const RSVP = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    attendance: 'akan-hadir',
    guests: 1,
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setSubmitted(true);
      setIsLoading(false);

      // Reset form
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          attendance: 'akan-hadir',
          guests: 1,
          message: '',
        });
        setSubmitted(false);
      }, 3000);
    }, 1500);
  };

  return (
    <section id="rsvp" className="py-20 md:py-28 px-4 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-sans font-semibold text-lg tracking-widest mb-2">
            KONFIRMASI KEHADIRAN
          </p>
          <h2 className="font-elegant text-4xl md:text-5xl text-accent mb-4">RSVP</h2>
          <p className="text-gray-600 font-sans">
            Mohon konfirmasi kehadiran Anda sebelum 1 Juni 2026
          </p>
        </div>

        {submitted ? (
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-500 rounded-3xl p-8 md:p-12 text-center">
            <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
            <h3 className="font-elegant text-2xl md:text-3xl text-accent mb-2">
              Terima Kasih!
            </h3>
            <p className="text-gray-600 font-sans">
              Konfirmasi kehadiran Anda telah kami terima. Sampai jumpa di hari istimewa kami!
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-light rounded-3xl p-8 md:p-10 border border-primary border-opacity-20"
          >
            <div className="space-y-6">
              {/* Name */}
              <div>
                <label className="block font-sans font-semibold text-accent mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary border-opacity-30 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 font-sans"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-sans font-semibold text-accent mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary border-opacity-30 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 font-sans"
                  placeholder="email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block font-sans font-semibold text-accent mb-2">
                  Nomor Telepon *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-primary border-opacity-30 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 font-sans"
                  placeholder="08123456789"
                />
              </div>

              {/* Attendance */}
              <div>
                <label className="block font-sans font-semibold text-accent mb-2">
                  Konfirmasi Kehadiran *
                </label>
                <div className="flex gap-4 flex-wrap">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="attendance"
                      value="akan-hadir"
                      checked={formData.attendance === 'akan-hadir'}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="font-sans">Akan Hadir</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="attendance"
                      value="tidak-hadir"
                      checked={formData.attendance === 'tidak-hadir'}
                      onChange={handleChange}
                      className="w-4 h-4 text-primary"
                    />
                    <span className="font-sans">Tidak Bisa Hadir</span>
                  </label>
                </div>
              </div>

              {/* Guests */}
              {formData.attendance === 'akan-hadir' && (
                <div>
                  <label className="block font-sans font-semibold text-accent mb-2">
                    Jumlah Tamu *
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-primary border-opacity-30 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 font-sans"
                  >
                    <option value="1">1 Orang</option>
                    <option value="2">2 Orang</option>
                    <option value="3">3 Orang</option>
                    <option value="4">4 Orang</option>
                  </select>
                </div>
              )}

              {/* Message */}
              <div>
                <label className="block font-sans font-semibold text-accent mb-2">
                  Pesan untuk Pengantin
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-primary border-opacity-30 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary focus:ring-opacity-20 font-sans resize-none"
                  placeholder="Tulis ucapan atau doa untuk pengantin..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-accent text-white font-sans font-semibold py-3 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Mengirim...' : 'Konfirmasi Kehadiran'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
