import  { useRef, useEffect } from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const scrollRef = useRef(null);

  const feedbacks = [
    {
      name: "Sahithi",
      role: "Dairy Farmer",
      message: "The best farm management tool I've used!",
      rating: 5,
      image: "https://res.cloudinary.com/dzymyjltu/image/upload/v1738604827/WhatsApp_Image_2025-02-03_at_23.16.45_88a860de_pgp8in.jpg"
    },
    {
      name: "Prajwal",
      role: "Livestock Manager",
      message: "Easy to use and highly effective for livestock tracking.",
      rating: 5,
      image: "https://res.cloudinary.com/dou3jymem/image/upload/v1760168563/Screenshot_2025-10-11_131225_pujs0p.png"
    },
    {
      name: "Ravi Kumar",
      role: "Veterinarian",
      message: "Helped me streamline veterinary consultations.",
      rating: 5,
      image: "https://res.cloudinary.com/dou3jymem/image/upload/v1760168095/Screenshot_2025-10-11_130319_fepxnq.png"
    },
    {
      name: "Amulya Sree",
      role: "Farm Owner",
      message: "A must-have for every modern farmer!",
      rating: 5,
      image: "https://res.cloudinary.com/dou3jymem/image/upload/v1760168295/Screenshot_2025-10-11_130757_d1we9a.png"
    }
  ];

  useEffect(() => {
    const scroll = scrollRef.current;
    if (!scroll) return;

    const animate = () => {
      if (scroll.scrollLeft >= scroll.scrollWidth - scroll.clientWidth) {
        scroll.scrollLeft = 0;
      } else {
        scroll.scrollLeft += 1;
      }
    };

    const animation = setInterval(animate, 50);
    return () => clearInterval(animation);
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-yellow-50 to-blue-50">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12 sm:mb-16">
          What Our Users Say
        </h2>

        <div
          ref={scrollRef}
          className="flex overflow-x-hidden gap-4 sm:gap-6 pb-6 sm:pb-8"
        >
          {[...feedbacks, ...feedbacks].map((feedback, index) => (
            <div
              key={index}
              className="relative flex-none w-80 sm:w-96 bg-white/20 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/30 flex flex-col justify-between"
            >
              {/* Feedback Header */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-xs sm:text-sm text-gray-600">Feedback 0{(index % 4) + 1}</span>
                </div>
              </div>

              {/* Feedback Message */}
              <div>
                <p className="text-gray-700 mb-4 sm:mb-6 mt-6 sm:mt-5 text-sm sm:text-base">{feedback.message}</p>
              </div>

              {/* Push stars, line, and user info to bottom */}
              <div className="mt-auto">
                {/* Star Ratings */}
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(feedback.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Separator Line */}
                <hr className="border-gray-300 mb-3 sm:mb-4" />

                {/* User Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={feedback.image}
                    alt={feedback.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{feedback.name}</h3>
                    <p className="text-emerald-600 text-xs sm:text-sm">{feedback.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;