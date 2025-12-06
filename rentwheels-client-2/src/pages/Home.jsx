import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom";
import { getFeaturedCars } from "../utils/api";
import { toast } from "react-toastify";
import { Search, Shield, Clock, Star, Car, MapPin, ChevronRight, CheckCircle, ThumbsUp, Award, Users, Calendar, Heart, Quote, TrendingUp, Headphones, DollarSign, Zap } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const Home = () => {
  const [search, setSearch] = useState("");
  const [featuredCars, setFeaturedCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedCars();
  }, []);

  const fetchFeaturedCars = async () => {
    try {
      const response = await getFeaturedCars();
      setFeaturedCars(response.data);
      setFilteredCars(response.data);
    } catch (error) {
      toast.error("Failed to load featured cars");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);
    setFilteredCars(
      featuredCars.filter(car =>
        car.name.toLowerCase().includes(value) ||
        car.category.toLowerCase().includes(value) ||
        car.providerName.toLowerCase().includes(value)
      )
    );
  };

  // Top Rated Cars (Mock data - in real app this would come from API)
  const topRatedCars = [
    {
      id: 1,
      name: "Tesla Model S",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      reviews: 128,
      price: 199,
      category: "Luxury Electric"
    },
    {
      id: 2,
      name: "BMW X5",
      image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 96,
      price: 149,
      category: "Premium SUV"
    },
    {
      id: 3,
      name: "Audi Q7",
      image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      reviews: 87,
      price: 159,
      category: "Luxury SUV"
    },
    {
      id: 4,
      name: "Mercedes E-Class",
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      reviews: 112,
      category: "Executive Sedan"
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      id: 1,
      name: "Ahmed Rahim",
      role: "Business Traveler",
      content: "The service is outstanding! I've rented cars from many platforms, but RentWheel provides the best customer support and vehicle quality. The booking process is incredibly smooth.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 2,
      name: "Fatima Akter",
      role: "Family Vacationer",
      content: "Perfect for family trips! The cars are always clean, well-maintained, and the prices are very reasonable. The 24/7 support gives us peace of mind during long journeys.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=200&q=80"
    },
    {
      id: 3,
      name: "Rajesh Sharma",
      role: "Adventure Enthusiast",
      content: "As someone who loves road trips, I appreciate the wide variety of vehicles available. From SUVs for mountain trips to comfortable sedans for city tours - they have it all!",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    }
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-base-100 to-base-200">
        <div className="text-center">
          <div className="relative">
            <Car className="w-16 h-16 mx-auto mb-4 text-primary animate-pulse" />
            <div className="absolute inset-0 w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-base-content/70">Loading amazing cars...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-base-100">
      {/* Hero Section with Improved Slider - Updated with meaningful content */}
      <section className="relative h-[600px] overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          className="h-full"
        >
          {[
            {
              image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2070&q=80",
              title: "Premium Car Rental Service",
              subtitle: "Experience luxury and comfort with our wide range of premium vehicles",
              description: "From luxury sedans to family SUVs, we offer the best vehicles for every occasion."
            },
            {
              image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=2070&q=80",
              title: "Easy Booking Process",
              subtitle: "Book your dream car in just 3 clicks",
              description: "Our user-friendly platform makes car rental simple, fast, and convenient."
            },
            {
              image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=2070&q=80",
              title: "24/7 Customer Support",
              subtitle: "We're always here to help you",
              description: "Round-the-clock assistance for all your rental needs and emergencies."
            }
          ].map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-base-100/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-base-100/30 via-transparent to-transparent" />

                <div className="relative z-10 h-full flex items-center px-4 md:px-8 lg:px-16">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                  >
                    <span className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full text-primary mb-4 font-semibold">
                      RentWheel Excellence
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 text-base-content">
                      <Typewriter
                        words={[slide.title]}
                        loop={true}
                        cursor
                        cursorStyle="|"
                        typeSpeed={70}
                        deleteSpeed={50}
                        delaySpeed={4000}
                      />
                    </h1>
                    <p className="text-xl md:text-2xl text-base-content/80 mb-4">
                      {slide.subtitle}
                    </p>
                    <p className="text-lg text-base-content/60 mb-8 max-w-xl">
                      {slide.description}
                    </p>
                    <Link
                      to="/cars"
                      className="inline-flex items-center gap-2 bg-primary text-primary-content px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                      Explore Cars
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Search Section */}
      <section className="relative z-20 -mt-16 px-4 md:px-8 lg:px-16">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-base-100 rounded-2xl shadow-2xl p-6 border border-base-300">
            <div className="flex items-center gap-3 mb-6">
              <Search className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-base-content">Find Your Perfect Ride</h2>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <Search className="w-5 h-5 text-base-content/60" />
              </div>
              <input
                type="text"
                placeholder="Search by Car Name, Category, or Provider..."
                value={search}
                onChange={handleSearch}
                className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border-2 border-base-300 focus:border-primary focus:outline-none bg-base-100 text-base-content placeholder-base-content/50"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Cars Section - Updated to show 6 newest cars */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-8 h-1 bg-primary rounded-full"></div>
                <span className="text-primary font-semibold">NEWEST ADDITIONS</span>
                <div className="w-8 h-1 bg-primary rounded-full"></div>
              </div>
              <h2 className="text-4xl font-bold mb-4 text-base-content">Newest Cars in Fleet</h2>
              <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
                Latest additions to our premium collection
              </p>
            </div>

            {filteredCars.length === 0 ? (
              <div className="text-center py-12 bg-base-200 rounded-2xl">
                <Car className="w-16 h-16 mx-auto mb-4 text-base-content/40" />
                <h3 className="text-2xl font-bold mb-2 text-base-content">No cars found</h3>
                <p className="text-base-content/70 mb-6">Try adjusting your search criteria</p>
                <button
                  onClick={() => {
                    setSearch("");
                    setFilteredCars(featuredCars);
                  }}
                  className="btn btn-primary"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCars.slice(0, 6).map((car, index) => (
                  <motion.div
                    key={car._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="group bg-base-100 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-base-300"
                  >
                    <div className="relative h-64 w-full overflow-hidden">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-base-100/30 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-md ${car.status === 'available'
                          ? 'bg-success/20 text-success border border-success/30'
                          : 'bg-error/20 text-error border border-error/30'
                          }`}>
                          {car.status.charAt(0).toUpperCase() + car.status.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-base-content mb-1">
                            {car.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-base-content/60">
                            <MapPin className="w-4 h-4" />
                            <span>{car.providerName}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary">
                            ${car.price}<span className="text-sm font-normal">/day</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-base-200 text-base-content rounded-lg text-sm">
                          {car.category}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-warning text-warning" />
                          <span className="text-sm font-medium">4.8</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span>5 Seats</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span>Auto</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span>Airbag</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-base-content/70">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span>Bluetooth</span>
                        </div>
                      </div>

                      <Link
                        to={`/cars/${car._id}`}
                        className="block w-full text-center bg-gradient-to-r from-primary to-primary/90 text-primary-content py-3 rounded-xl hover:from-primary/90 hover:to-primary/80 transition-all duration-300 font-semibold hover:shadow-lg group-hover:scale-105"
                      >
                        View Details
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Why Rent With Us Section - Updated with 4 specific benefits */}
      <section className="py-16 bg-gradient-to-b from-base-100 to-base-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <span className="text-primary font-semibold">WHY CHOOSE US</span>
              <div className="w-8 h-1 bg-primary rounded-full"></div>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-base-content">
              Why Rent With <span className="text-primary">RentWheel</span>?
            </h2>
            <p className="text-xl text-base-content/70 max-w-3xl mx-auto">
              Discover the benefits that make us the preferred choice for thousands of customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Easy Booking Process",
                description: "Book your car in just 3 clicks with our intuitive platform",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Affordable Rates",
                description: "Competitive pricing with no hidden charges or extra fees",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Trusted Providers",
                description: "Verified partners with excellent service track records",
                color: "from-purple-500 to-violet-500"
              },
              {
                icon: <Headphones className="w-8 h-8" />,
                title: "24/7 Support",
                description: "Round-the-clock assistance for all your needs",
                color: "from-orange-500 to-red-500"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-base-100 p-8 rounded-2xl shadow-xl border border-base-300 text-center group hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-12 transition-transform duration-300`}>
                  <div className="text-white">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-base-content group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-base-content/70 leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-6 pt-6 border-t border-base-300">
                  <span className="text-sm font-semibold text-primary">
                    Learn More →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated Cars Section - Extra Section 1 */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-base-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <span className="text-primary font-semibold">TOP RATED</span>
              <div className="w-8 h-1 bg-primary rounded-full"></div>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-base-content">
              Customer Favorite Cars
            </h2>
            <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
              Most loved vehicles by our customers with highest ratings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {topRatedCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-base-100 rounded-2xl shadow-lg overflow-hidden border border-base-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-warning text-warning-content px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{car.rating}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-content px-3 py-1 rounded-full text-sm font-bold">
                    TOP RATED
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-base-content">{car.name}</h3>
                  <p className="text-base-content/60 mb-4">{car.category}</p>

                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(car.rating) ? 'fill-warning text-warning' : 'text-base-content/30'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-base-content/60">{car.reviews} reviews</span>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-base-300">
                    <div>
                      <span className="text-2xl font-bold text-primary">${car.price}</span>
                      <span className="text-sm text-base-content/60">/day</span>
                    </div>
                    <button className="btn btn-primary btn-sm">
                      <Heart className="w-4 h-4 mr-2" />
                      Save
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/cars?sort=rating"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-semibold text-lg"
            >
              View All Top Rated Cars
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section - Extra Section 2 */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-8 h-1 bg-primary rounded-full"></div>
              <span className="text-primary font-semibold">TESTIMONIALS</span>
              <div className="w-8 h-1 bg-primary rounded-full"></div>
            </div>
            <h2 className="text-4xl font-bold mb-4 text-base-content">
              What Our Customers Say
            </h2>
            <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
              Real stories from satisfied customers who chose RentWheel for their journeys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-base-100 p-8 rounded-2xl shadow-lg border border-base-300 relative"
              >
                <div className="absolute -top-4 left-8">
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h4 className="font-bold text-lg text-base-content">{testimonial.name}</h4>
                    <p className="text-sm text-base-content/60">{testimonial.role}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < testimonial.rating ? 'fill-warning text-warning' : 'text-base-content/30'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-base-content/80 italic leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-base-300">
                  <span className="text-sm text-base-content/60">
                    Verified Customer
                  </span>
                  <ThumbsUp className="w-5 h-5 text-success" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Happy Customers", value: "10,000+", icon: <Users className="w-8 h-8" /> },
              { label: "Cars Rented", value: "25,000+", icon: <Car className="w-8 h-8" /> },
              { label: "Trusted Partners", value: "500+", icon: <Award className="w-8 h-8" /> },
              { label: "Support Available", value: "24/7", icon: <Clock className="w-8 h-8" /> }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className="text-center p-6 bg-gradient-to-br from-base-100 to-base-200 rounded-2xl border border-base-300"
              >
                <div className="text-primary mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-base-content mb-2">{stat.value}</div>
                <div className="text-base-content/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 via-base-200 to-secondary/10 rounded-3xl p-12 text-center border border-primary/20">
            <h2 className="text-4xl font-bold mb-6 text-base-content">
              Ready to <span className="text-primary">Start Your Journey</span>?
            </h2>
            <p className="text-xl text-base-content/70 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust RentWheel for their transportation needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/cars"
                className="btn btn-primary btn-lg px-8 hover:scale-105 transition-transform"
              >
                Browse All Cars
              </Link>
              {!localStorage.getItem("access-token") && (
                <Link
                  to="/register"
                  className="btn btn-outline btn-primary btn-lg px-8 hover:scale-105 transition-transform"
                >
                  Sign Up For Free
                </Link>
              )}
            </div>
            <p className="text-base-content/60 mt-6 text-sm">
              No credit card required to sign up • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;