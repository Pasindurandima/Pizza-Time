import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import Cart from '../components/Cart';
import CartButton from '../components/CartButton';

// Import all images from assets
import hero1 from '../assets/hero1.jpeg';
import hero2 from '../assets/hero2.jpeg';
import hero3 from '../assets/hero3.jpeg';
import pizza1 from '../assets/pizza1.jpeg';
import pizza2 from '../assets/pizza2.jpeg';
import pizza3 from '../assets/pizza3.jpg';
import category1 from '../assets/category1.jpeg';
import category2 from '../assets/category2.jpeg';
import category3 from '../assets/category3.jpeg';
import category4 from '../assets/category4.jpeg';
import blog1 from '../assets/blog1.webp';
import blog2 from '../assets/blog2.webp';
import blog3 from '../assets/blog3.webp';
import service1 from '../assets/services1.avif';
import service2 from '../assets/services2.avif';
import service3 from '../assets/services3.jpg';
import stats1 from '../assets/stats1.jpeg';
import stats2 from '../assets/stats2.jpeg';
import stats3 from '../assets/stats3.jpeg';
import stats4 from '../assets/stats4.jpeg';
import contact1 from '../assets/member4.jpg';
import contact2 from '../assets/member2.jpg';
import contact3 from '../assets/member5.jpg';
import newsletterImg from '../assets/newsletter.jpeg';
import newsletterImg2 from '../assets/newsletter2.jpeg';
import newsletterImg3 from '../assets/newsletter3.jpeg';
import { MapPin, Phone, Mail } from 'lucide-react';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [email, setEmail] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  
  // Cart functionality
  const { addItem, totalItems } = useCart();
  const [addingToCart, setAddingToCart] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hero carousel slides with background images
  const heroSlides = [
    {
      id: 1,
      title: "Welcome to Pizza Time",
      subtitle: "Try Something Amazing",
      description: "Ordering your favorite Pizza is quick and easy with our app or on our website. Experience the finest Italian pizza crafted with premium ingredients.",
      image: hero1,
      cta: "Order Now"
    },
    {
      id: 2,
      title: "Hot Pizza Meals",
      subtitle: "Fresh & Delicious Every Time",
      description: "Our hot pizza meals are prepared with the freshest ingredients and delivered piping hot to your doorstep for the perfect dining experience.",
      image: hero2,
      cta: "View Menu"
    },
    {
      id: 3,
      title: "50 Pizza Branches",
      subtitle: "Serving You Everywhere",
      description: "With 50 branches across the city, Pizza Time is always close to you. Find your nearest location and enjoy our signature pizzas.",
      image: hero3,
      cta: "Find Location"
    },
    {
      id: 4,
      title: "Artisan Crafted Pizzas",
      subtitle: "Made with Love & Passion",
      description: "Every pizza is handcrafted by our skilled chefs using traditional techniques and the finest imported ingredients from Italy.",
      image: pizza1,
      cta: "Explore Menu"
    },
    {
      id: 5,
      title: "Premium Dining Experience",
      subtitle: "More Than Just Pizza",
      description: "Immerse yourself in our cozy atmosphere while enjoying gourmet pizzas paired with carefully selected wines and beverages.",
      image: pizza2,
      cta: "Book Table"
    }
  ];

  // Featured pizzas with menu pricing - Fixed duplicate IDs
  const featuredPizzas = [
    {
      id: 1,
      name: "Margherita Classic",
      description: "Fresh mozzarella, tomato sauce, basil leaves",
      price: "$12.99",
      image: pizza1,
      rating: 4.8,
      category: "Classic"
    },
    {
      id: 2,
      name: "Pepperoni Supreme",
      description: "Premium pepperoni, mozzarella, signature sauce",
      price: "$15.99",
      image: pizza2,
      rating: 4.9,
      category: "Meat Lovers"
    },
    {
      id: 3,
      name: "Veggie Delight",
      description: "Bell peppers, mushrooms, olives, onions",
      price: "$14.99",
      image: pizza3,
      rating: 4.7,
      category: "Vegetarian"
    },
    {
      id: 4,
      name: "Veggie Supreme",
      description: "Bell peppers, mushrooms, olives, onions, artichokes",
      price: "$16.99",
      image: hero1,
      rating: 4.7,
      category: "Vegetarian"
    },
    {
      id: 5,
      name: "Margherita Deluxe",
      description: "Double mozzarella, tomato sauce, fresh basil",
      price: "$15.99",
      image: hero2,
      rating: 4.8,
      category: "Classic"
    },
    {
      id: 6,
      name: "Garden Fresh",
      description: "Bell peppers, mushrooms, olives, onions, spinach",
      price: "$15.99",
      image: hero3,
      rating: 4.6,
      category: "Vegetarian"
    }
  ];

  // Meal categories
  const mealCategories = [
    {
      name: "Classic Pizzas",
      description: "Traditional favorites that never go out of style",
      image: category1
    },
    {
      name: "Gourmet Specials",
      description: "Premium ingredients for sophisticated palates",
      image: category2
    },
    {
      name: "Vegetarian",
      description: "Fresh vegetables and plant-based deliciousness",
      image: category3
    },
    {
      name: "Meat Lovers",
      description: "Hearty pizzas packed with premium meats",
      image: category4
    }
  ];

  // Blog posts
  const blogPosts = [
    {
      title: "The Art of Perfect Pizza Dough",
      excerpt: "Discover the secrets behind our signature pizza dough recipe...",
      image: blog1,
      date: "2 days ago"
    },
    {
      title: "New Summer Menu Launched",
      excerpt: "Exciting new flavors and seasonal ingredients now available...",
      image: blog2,
      date: "1 week ago"
    },
    {
      title: "Pizza Time Wins Best Restaurant Award",
      excerpt: "We're honored to receive the 'Best Pizza Restaurant 2024' award...",
      image: blog3,
      date: "2 weeks ago"
    }
  ];

  // Auto-advance carousel with pause on hover and progress tracking
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    let progressTimer;
    let slideTimer;
    
    if (!isPaused) {
      // Reset progress when starting
      setProgress(0);
      
      // Progress animation
      progressTimer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + (100 / 40); // 40 intervals in 4 seconds (4000ms / 100ms)
        });
      }, 100);
      
      // Slide change
      slideTimer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setProgress(0); // Reset progress when slide changes
      }, 4000);
    } else {
      // Pause progress when hover
      clearInterval(progressTimer);
      clearInterval(slideTimer);
    }
    
    return () => {
      clearInterval(progressTimer);
      clearInterval(slideTimer);
    };
  }, [heroSlides.length, isPaused, currentSlide]);

  // Intersection Observer for animations and section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-100px 0px -100px 0px' }
    );

    const sections = [
      'home', 'services', 'menu-pricing', 'categories', 
      'blog', 'contact'
    ];

    sections.forEach(section => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };
  
  // Contact form handlers
  const handleContactFormChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const validateContactForm = () => {
    const errors = {};
    
    if (!contactForm.name.trim()) errors.name = 'Name is required';
    if (!contactForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      errors.email = 'Email is invalid';
    }
    if (!contactForm.subject.trim()) errors.subject = 'Subject is required';
    if (!contactForm.message.trim()) errors.message = 'Message is required';
    
    return errors;
  };
  
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const errors = validateContactForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Thank you for your message! We\'ll get back to you soon.');
      setContactForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Add to cart handler
  const handleAddToCart = async (pizza) => {
    setAddingToCart(pizza.id);
    
    try {
      // Add to cart with animation
      addItem(pizza);
      
      // Show success feedback
      setTimeout(() => {
        setAddingToCart(null);
      }, 1000);
      
    } catch (error) {
      console.error('Error adding to cart:', error);
      setAddingToCart(null);
    }
  };

  // Order now handler (direct to cart/checkout)
  const handleOrderNow = async (pizza) => {
    await handleAddToCart(pizza);
    // Could redirect to checkout page or open cart
    setTimeout(() => {
      alert(`${pizza.name} added to cart! Items in cart: ${totalItems + 1}`);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cart Button */}
      <CartButton onClick={() => setIsCartOpen(true)} />
      
      {/* Cart Component */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      {/* Hero Section with Image Slideshow */}
      <section 
        id="home" 
        className="relative h-screen overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative flex items-center justify-center h-screen overflow-hidden">
          {/* Background Image Slideshow */}
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black/50"></div>
              </div>
            </div>
          ))}

          {/* Dynamic Content based on current slide */}
          <div className="relative z-20 text-center text-white max-w-5xl mx-auto px-6">
            <div className="transform transition-all duration-1000 ease-in-out animate-fade-in-up">
              <span className="inline-block bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 text-orange-300 px-6 py-2 rounded-full text-sm font-semibold mb-6 animate-float">
                {heroSlides[currentSlide].subtitle}
              </span>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                <span className="block text-white drop-shadow-2xl">
                  {heroSlides[currentSlide].title.split(' ').slice(0, -2).join(' ')}
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 drop-shadow-lg">
                  {heroSlides[currentSlide].title.split(' ').slice(-2).join(' ')}
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
                {heroSlides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={() => scrollToSection('menu-pricing')}
                  className="group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-110 shadow-2xl border-2 border-transparent hover:border-white/20"
                >
                  <span className="flex items-center justify-center gap-2">
                    {heroSlides[currentSlide].cta}
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </span>
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="group bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-110 shadow-2xl backdrop-blur-sm"
                >
                  <span className="flex items-center justify-center gap-2">
                    Contact Us
                    <span className="group-hover:translate-x-1 transition-transform duration-300">📞</span>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="absolute left-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <span className="text-2xl">‹</span>
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <span className="text-2xl">›</span>
          </button>
        </div>
        
        {/* Enhanced Carousel Indicators with Progress */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setProgress(0);
              }}
              className={`relative h-3 rounded-full transition-all duration-500 hover:scale-125 overflow-hidden ${
                index === currentSlide 
                  ? 'bg-white/30 w-16 shadow-lg' 
                  : 'bg-white/40 hover:bg-white/60 w-3'
              }`}
            >
              {index === currentSlide && (
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
        
        {/* Auto-advance control */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-30">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 border border-white/20"
            title={isPaused ? "Resume slideshow" : "Pause slideshow"}
          >
            <span className="text-lg">
              {isPaused ? '▶️' : '⏸️'}
            </span>
          </button>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 z-10 hidden lg:block">
          <div className="animate-bounce">
            <div className="w-4 h-4 bg-orange-400 rounded-full opacity-60"></div>
          </div>
        </div>
        <div className="absolute top-1/3 right-16 z-10 hidden lg:block">
          <div className="animate-pulse">
            <div className="w-6 h-6 bg-yellow-400 rounded-full opacity-40"></div>
          </div>
        </div>
        <div className="absolute bottom-1/4 left-20 z-10 hidden lg:block">
          <div className="animate-bounce" style={{ animationDelay: '1s' }}>
            <div className="w-3 h-3 bg-red-400 rounded-full opacity-50"></div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="inline-block bg-orange-100 text-orange-600 px-6 py-2 rounded-full text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience exceptional service with every order at Pizza Time - where quality meets convenience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                image: pizza3,
                title: "Hot Pizza Meals",
                description: "Fresh, hot pizzas delivered straight from our ovens to your table with guaranteed temperature perfection",
                icon: "🍕",
                color: "from-red-500 to-orange-500"
              },
              {
                image: service2,
                title: "Easy Online Ordering",
                description: "Quick and convenient ordering through our app or website with real-time tracking",
                icon: "📱",
                color: "from-blue-500 to-purple-500"
              },
              {
                image: service3,
                title: "Fast Delivery",
                description: "Lightning-fast delivery service ensuring your pizza arrives hot and fresh every time",
                icon: "🚀",
                color: "from-green-500 to-teal-500"
              }
            ].map((service, index) => (
              <div
                key={index}
                className={`group relative text-center p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100 overflow-hidden ${
                  isVisible.services ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} group-hover:h-2 transition-all duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-3xl transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {service.icon}
                  </div>
                  
                  <div className="h-40 mb-6 flex items-center justify-center rounded-2xl overflow-hidden bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300">
                    <img src={service.image} alt={service.title} className="h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-orange-50/0 group-hover:to-orange-50/20 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Pricing Section */}
      <section id="menu-pricing" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22 width=%2232%22 height=%2232%22 fill=%22none%22 stroke=%22rgb(148 163 184 / 0.05)%22 stroke-dasharray=%225 3%22 stroke-width=%221%22%3e%3cpath d=%22m0 .5 32 32M32 .5 0 32%22/%3e%3c/svg%3e')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-orange-500/20 text-orange-400 px-6 py-2 rounded-full text-sm font-semibold mb-4 border border-orange-400/20">
              Our Specialties
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Menu <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Pricing</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Delicious pizzas at unbeatable prices - quality you can taste, value you can afford
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredPizzas.map((pizza, index) => (
              <div
                key={pizza.id}
                className={`group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden hover:scale-105 transition-all duration-500 hover:shadow-2xl border border-gray-700/50 hover:border-orange-500/50 ${
                  isVisible['menu-pricing'] ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold z-20 shadow-lg">
                  {pizza.category}
                </div>
                
                <div className="absolute top-4 right-4 z-20">
                  <div className="flex items-center bg-black/50 backdrop-blur-sm text-yellow-400 px-3 py-1 rounded-full">
                    <span className="mr-1 text-lg">⭐</span>
                    <span className="text-sm font-semibold">{pizza.rating}</span>
                  </div>
                </div>
                
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
                </div>
                
                <div className="p-6 relative z-10">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-orange-400 transition-colors duration-300">{pizza.name}</h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">{pizza.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <span className="text-sm text-gray-400 mb-1">Starting from</span>
                      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">{pizza.price}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleAddToCart(pizza)}
                      disabled={addingToCart === pizza.id}
                      className="flex-1 group/btn bg-gray-800 hover:bg-gray-700 text-white px-4 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 border border-gray-600 hover:border-orange-500 disabled:opacity-50"
                    >
                      {addingToCart === pizza.id ? (
                        <span className="flex items-center justify-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          Adding...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          🛒 Add to Cart
                        </span>
                      )}
                    </button>
                    
                    <button 
                      onClick={() => handleOrderNow(pizza)}
                      disabled={addingToCart === pizza.id}
                      className="flex-1 group/btn bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-4 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Order Now
                        <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </button>
                  </div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-transparent to-red-500/0 group-hover:from-orange-500/5 group-hover:to-red-500/5 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-white to-red-50 relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 width=%22100%22 height=%22100%22 fill=%22none%22 stroke=%22rgb(251 146 60 / 0.05)%22 stroke-width=%221%22%3e%3ccircle cx=%2250%22 cy=%2250%22 r=%2245%22/%3e%3c/svg%3e')] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
              Our Achievements
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Numbers That <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Speak</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "50 +", label: "Pizza Branches", image: stats1, icon: "🏢", color: "from-orange-500 to-red-500" },
              { number: "200 +", label: "Number of Awards", image: stats2, icon: "🏆", color: "from-yellow-500 to-orange-500" },
              { number: "10,485 +", label: "Happy Customers", image: stats3, icon: "😊", color: "from-green-500 to-teal-500" },
              { number: "400 +", label: "Staff Members", image: stats4, icon: "👥", color: "from-blue-500 to-purple-500" }
            ].map((stat, index) => (
              <div
                key={index}
                className="group text-center transform hover:scale-105 transition-all duration-500"
              >
                <div className="relative mb-6">
                  <div className="h-48 w-full rounded-2xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300 relative">
                    <img src={stat.image} alt={stat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    <div className={`absolute top-4 right-4 w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {stat.icon}
                    </div>
                  </div>
                </div>
                
                <div className={`text-5xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meal Categories */}
      <section id="categories" className="py-24 bg-gradient-to-br from-white via-gray-50 to-orange-50 relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 40 40%22 width=%2240%22 height=%2240%22 fill=%22none%22 stroke=%22rgb(251 146 60 / 0.04)%22 stroke-width=%221%22%3e%3cpath d=%22M20 5 Q35 20 20 35 Q5 20 20 5%22/%3e%3c/svg%3e')] opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4 tracking-wide">
              Our Menu
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
              Meal <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Categories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our diverse menu categories crafted to satisfy every craving and dietary preference
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mealCategories.map((category, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer border border-gray-100 ${
                  isVisible.categories ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-500"></div>
                </div>
                
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-2xl font-bold mb-3 leading-tight">{category.name}</h3>
                    <p className="text-sm text-gray-200 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {category.description}
                    </p>
                    
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex items-center text-orange-400 font-semibold text-sm">
                        Explore Menu
                        <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="absolute top-4 right-4 w-12 h-12 bg-orange-500/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-0 group-hover:scale-100">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 width=%2220%22 height=%2220%22 fill=%22none%22 stroke=%22rgb(251 146 60 / 0.05)%22 stroke-width=%221%22%3e%3ccircle cx=%2210%22 cy=%2210%22 r=%228%22/%3e%3c/svg%3e')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-8">
              {[newsletterImg, category2, newsletterImg3].map((img, index) => (
                <div 
                  key={index}
                  className="group relative"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-500">
                    <img
                      src={img}
                      alt={`Newsletter ${index + 1}`}
                      className="h-60 w-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/30 via-transparent to-transparent group-hover:from-orange-500/50 transition-all duration-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-orange-500/20 text-orange-400 px-6 py-2 rounded-full text-sm font-semibold mb-6 border border-orange-400/20">
              Stay Connected
            </span>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Stay Updated with <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Pizza Time</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Subscribe to our newsletter to receive updates about the menu and enjoy awesome gifts!
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-6 max-w-lg mx-auto">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-6 py-4 rounded-full text-gray-900 bg-white border-2 border-transparent focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300 text-lg"
                  required
                />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-red-500 opacity-0 hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
              </div>
              
              <button
                type="submit"
                className="group bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-2xl hover:shadow-orange-500/25 animate-glow"
              >
                <span className="flex items-center justify-center gap-2">
                  Subscribe Now
                  <span className="group-hover:translate-x-1 transition-transform duration-300">📧</span>
                </span>
              </button>
            </form>
            
            <p className="text-sm text-gray-400 mt-6">
              🎁 Get exclusive offers and be the first to know about new menu items!
            </p>
          </div>
        </div>
      </section>

      {/* Recent from Blog */}
      <section id="blog" className="py-24 bg-gradient-to-br from-gray-50 via-white to-orange-50 relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 60 60%22 width=%2260%22 height=%2260%22 fill=%22none%22 stroke=%22rgb(251 146 60 / 0.03)%22 stroke-width=%222%22%3e%3cpath d=%22M30 5 L30 55 M5 30 L55 30%22/%3e%3c/svg%3e')] opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-orange-500 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
              Latest Updates
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Recent from <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Blog</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Stay updated with the latest news, recipes, and stories from Pizza Time
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                  isVisible.blog ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-orange-500 font-semibold mb-2">{post.date}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <button className="text-orange-500 font-semibold hover:text-orange-600 transition-colors duration-300">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22 width=%2280%22 height=%2280%22 fill=%22none%22 stroke=%22rgb(251 146 60 / 0.03)%22 stroke-width=%222%22%3e%3crect x=%2210%22 y=%2210%22 width=%2260%22 height=%2260%22 rx=%2210%22/%3e%3c/svg%3e')] opacity-40"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-orange-500/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-red-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-yellow-500/10 rounded-full blur-xl animate-bounce"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full text-sm font-bold mb-6 tracking-wide shadow-lg animate-glow">
              💬 Get In Touch
            </span>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight text-white">
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-pink-500">Us</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Ready to experience the finest pizza? Have questions, feedback, or just want to say hello? 
              <br className="hidden md:block" />
              <span className="text-orange-400 font-semibold">We're here to make every interaction as delicious as our pizzas!</span>
            </p>
          </div>
          
          {/* Main Contact Content Grid */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* Contact Form */}
            <div className="space-y-8">
              <div className="text-left">
                <h3 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                  Send us a Message
                </h3>
                <p className="text-gray-300 text-lg">
                  Fill out the form below and we'll get back to you as soon as possible!
                </p>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactFormChange}
                      placeholder="Your Name"
                      className={`w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 ${
                        formErrors.name 
                          ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' 
                          : 'border-gray-600 focus:border-orange-500 focus:ring-orange-500/20'
                      }`}
                    />
                    {formErrors.name && (
                      <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                        <span>⚠️</span> {formErrors.name}
                      </p>
                    )}
                  </div>
                  
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactFormChange}
                      placeholder="Your Email"
                      className={`w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 ${
                        formErrors.email 
                          ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' 
                          : 'border-gray-600 focus:border-orange-500 focus:ring-orange-500/20'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                        <span>⚠️</span> {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="tel"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleContactFormChange}
                    placeholder="Phone Number (Optional)"
                    className="w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 transition-all duration-300"
                  />
                  
                  <div className="relative">
                    <input
                      type="text"
                      name="subject"
                      value={contactForm.subject}
                      onChange={handleContactFormChange}
                      placeholder="Subject"
                      className={`w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 ${
                        formErrors.subject 
                          ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' 
                          : 'border-gray-600 focus:border-orange-500 focus:ring-orange-500/20'
                      }`}
                    />
                    {formErrors.subject && (
                      <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                        <span>⚠️</span> {formErrors.subject}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="relative">
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactFormChange}
                    placeholder="Your Message"
                    rows={6}
                    className={`w-full px-6 py-4 bg-gray-800/50 backdrop-blur-sm border-2 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 resize-none ${
                      formErrors.message 
                        ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' 
                        : 'border-gray-600 focus:border-orange-500 focus:ring-orange-500/20'
                    }`}
                  />
                  {formErrors.message && (
                    <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
                      <span>⚠️</span> {formErrors.message}
                    </p>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-2xl hover:shadow-orange-500/25 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <span className="group-hover:translate-x-1 transition-transform duration-300">🚀</span>
                    </>
                  )}
                </button>
              </form>
            </div>
            
             


            {/* Contact Info Cards */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                Other Ways to Reach Us
              </h3>
              
              {/* Contact Cards */}
              {[
                {
                  icon: "📞",
                  title: "Customer Support",
                  description: "Our dedicated team is ready to assist you",
                  details: [
                    { label: "Phone", value: "000 (000) 123 4567", icon: "📱" },
                    { label: "Email", value: "support@pizzatime.com", icon: "📧" },
                    { label: "Hours", value: "Mon-Fri, 8:00am - 9:00pm (EST)", icon: "🕐" }
                  ],
                  gradient: "from-blue-500 to-purple-600",
                  image: contact1
                },
                {
                  icon: "💼",
                  title: "Business Inquiries",
                  description: "Partnerships, catering, and corporate orders",
                  details: [
                    { label: "Email", value: "business@pizzatime.com", icon: "📧" },
                    { label: "Response", value: "Usually within 4 hours", icon: "⚡" },
                    { label: "Special", value: "Bulk order discounts available", icon: "💰" }
                  ],
                  gradient: "from-green-500 to-teal-600",
                  image: contact2
                },
                {
                  icon: "💡",
                  title: "Feedback & Ideas",
                  description: "Help us improve with your valuable input",
                  details: [
                    { label: "Email", value: "feedback@pizzatime.com", icon: "📧" },
                    { label: "Rewards", value: "Get points for suggestions", icon: "🎁" },
                    { label: "Community", value: "Join our feedback panel", icon: "👥" }
                  ],
                  gradient: "from-orange-500 to-red-600",
                  image: contact3
                }
              ].map((contact, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm p-8 rounded-3xl border border-gray-700/50 hover:border-orange-500/50 transition-all duration-500 hover:scale-105 overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${contact.gradient} opacity-5 group-hover:opacity-10 rounded-full blur-2xl transition-opacity duration-500`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${contact.gradient} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {contact.icon}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
                          {contact.title}
                        </h4>
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {contact.description}
                        </p>
                      </div>
                      
                      <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-gray-600 group-hover:border-orange-500 transition-colors duration-300">
                        <img
                          src={contact.image}
                          alt={contact.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      {contact.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-3 group/item hover:bg-gray-700/30 p-2 rounded-lg transition-colors duration-300">
                          <span className="text-lg">{detail.icon}</span>
                          <div className="flex-1">
                            <span className="text-gray-400 text-sm font-medium">{detail.label}:</span>
                            <span className="text-white ml-2 group-hover/item:text-orange-400 transition-colors duration-300">
                              {detail.value}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              
            
            </div>
          </div>
          
          {/* Location Section */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold mb-4 text-gray-900">
                Visit Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Restaurant</span>
              </h3>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                Experience the finest pizza in a cozy, welcoming atmosphere. Located in the heart of the city with easy access and plenty of parking.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                {[
                  {
                    icon: <MapPin className="w-6 h-6" />,
                    title: "Address",
                    content: "123 Paradise Lane, Scenic Valley",
                    subtext: "Free parking available",
                    color: "text-blue-400"
                  },
                  {
                    icon: <Phone className="w-6 h-6" />,
                    title: "Phone",
                    content: "+1 (555) 123-4567",
                    subtext: "Call for reservations",
                    color: "text-green-400"
                  },
                  {
                    icon: <Mail className="w-6 h-6" />,
                    title: "Email",
                    content: "visit@pizzatime.com",
                    subtext: "For location inquiries",
                    color: "text-orange-400"
                  }
                ].map((item, idx) => (
                  <div key={idx} className="group flex items-center gap-6 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 border border-gray-200">
                    <div className={`w-14 h-14 ${item.color} bg-white rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg border border-gray-200`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-gray-900 font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-gray-700 font-medium">{item.content}</p>
                      <p className="text-gray-500 text-sm">{item.subtext}</p>
                    </div>
                  </div>
                ))}
                
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-2xl border border-orange-200">
                  <h4 className="text-gray-900 font-bold text-lg mb-3 flex items-center gap-2">
                    <span>🕐</span> Opening Hours
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monday - Thursday:</span>
                      <span className="text-gray-900 font-semibold">11:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Friday - Saturday:</span>
                      <span className="text-gray-900 font-semibold">11:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sunday:</span>
                      <span className="text-gray-900 font-semibold">12:00 PM - 9:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-200 hover:border-orange-500 transition-colors duration-300">
                <iframe
                  title="Pizza Time Location"
                  className="w-full h-full filter hover:brightness-110 transition-all duration-300"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.865183849764!2d79.86124631534757!3d6.927078020080832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0x4e1a0e8c9a0a0e1a!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1642678901234!5m2!1sen!2slk"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Bar */}
      <section className="bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 text-white py-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 width=%2220%22 height=%2220%22 fill=%22none%22 stroke=%22rgb(255 255 255 / 0.1)%22 stroke-width=%221%22%3e%3cpath d=%22M0 10 L20 10 M10 0 L10 20%22/%3e%3c/svg%3e')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4 tracking-wide">Have Questions?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-base">
                <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="text-xl">📞</span>
                  <span className="font-medium">000 (000) 123 4567</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="text-xl">📧</span>
                  <span className="font-medium">pizza@pizzatime.com</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="text-xl">🕰️</span>
                  <span className="font-medium">8:00am - 9:00pm</span>
                </div>
              </div>
            </div>
            
            <div className="flex-1 lg:max-w-md">
              <p className="text-orange-100 mb-4 text-lg font-semibold tracking-wide">Accepted Payment Methods</p>
              <div className="flex gap-3 justify-center lg:justify-end flex-wrap">
                <div className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                  <span>💳</span> Visa
                </div>
                <div className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                  <span>💳</span> Mastercard
                </div>
                <div className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2">
                  <span>💰</span> Cash
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251, 146, 60, 0.3); }
          50% { box-shadow: 0 0 30px rgba(251, 146, 60, 0.6); }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
        }
        
        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
        }
        
        .animate-scale-in {
          animation: scale-in 0.6s ease-out forwards;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .parallax-slow {
          transform: translateY(0);
          transition: transform 0.1s ease-out;
        }
        
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #fb923c, #dc2626);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #ea580c, #b91c1c);
        }
      `}</style>
    </div>
  );
};

export default HomePage;