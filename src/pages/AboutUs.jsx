import { useState } from 'react';
import {
  Award,
  Users,
  ShoppingBag,
  TrendingUp,
  Heart,
  Shield,
  Truck,
  Clock,
  Target,
  Eye,
  Lightbulb,
  CheckCircle,
  Star,
  Globe,
  Package,
  Headphones
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  const [activeTab, setActiveTab] = useState('story');

  // Statistics/Achievements
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: "10M+",
      label: "Happy Customers",
      color: "blue"
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      number: "50K+",
      label: "Products Sold",
      color: "green"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      number: "500+",
      label: "Cities Covered",
      color: "purple"
    },
    {
      icon: <Award className="w-8 h-8" />,
      number: "4.8/5",
      label: "Customer Rating",
      color: "yellow"
    }
  ];

  // Core Values
  const coreValues = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Trust & Authenticity",
      description: "We guarantee 100% genuine products with verified quality certifications. Your trust is our foundation.",
      color: "blue"
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Customer First",
      description: "Every decision we make starts with our customers. Your satisfaction drives our innovation and excellence.",
      color: "red"
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Continuous Innovation",
      description: "We constantly evolve our technology and services to provide you with the best shopping experience.",
      color: "green"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Inclusive Community",
      description: "We believe in creating opportunities and fostering a community where everyone feels valued and included.",
      color: "purple"
    }
  ];

  // Why Choose Us
  const whyChooseUs = [
    {
      icon: <Package className="w-10 h-10" />,
      title: "Premium Quality Products",
      description: "Handpicked selection of authentic perfumes, thoughtful gifts, and premium dates from trusted suppliers."
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Fast & Reliable Delivery",
      description: "Free shipping on orders above ₹999. Track your order in real-time with our advanced logistics."
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Secure Payments",
      description: "Industry-standard encryption and multiple payment options for your convenience and security."
    },
    {
      icon: <Headphones className="w-10 h-10" />,
      title: "24/7 Customer Support",
      description: "Dedicated support team available round the clock to assist you with any queries or concerns."
    },
    {
      icon: <CheckCircle className="w-10 h-10" />,
      title: "Easy Returns",
      description: "Hassle-free 7-day return policy with instant refunds. Your satisfaction is our guarantee."
    },
    {
      icon: <Star className="w-10 h-10" />,
      title: "Best Price Guarantee",
      description: "Competitive pricing with regular deals and discounts. Get the best value for your money."
    }
  ];

  // Team/Leadership (Optional - can add photos later)
  const leadership = [
    {
      name: "Rajesh Kumar",
      position: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/men/1.jpg",
      bio: "15+ years in e-commerce with a vision to revolutionize online shopping in India."
    },
    {
      name: "Priya Sharma",
      position: "Chief Operating Officer",
      image: "https://randomuser.me/api/portraits/women/2.jpg",
      bio: "Operations expert ensuring seamless customer experience and efficient logistics."
    },
    {
      name: "Amit Patel",
      position: "Chief Technology Officer",
      image: "https://randomuser.me/api/portraits/men/3.jpg",
      bio: "Tech innovator driving digital transformation and platform excellence."
    },
    {
      name: "Sneha Reddy",
      position: "Head of Customer Experience",
      image: "https://randomuser.me/api/portraits/women/4.jpg",
      bio: "Customer advocate dedicated to delivering exceptional service and satisfaction."
    }
  ];

  // Milestones/Timeline
  const milestones = [
    {
      year: "2018",
      title: "The Beginning",
      description: "YourStore was founded with a mission to bring premium products to every Indian household."
    },
    {
      year: "2019",
      title: "Rapid Growth",
      description: "Expanded to 50+ cities with 100K+ happy customers and launched mobile app."
    },
    {
      year: "2020",
      title: "Customer Milestone",
      description: "Crossed 1 million orders and introduced same-day delivery in major metros."
    },
    {
      year: "2021",
      title: "Product Expansion",
      description: "Added 10,000+ new products and partnered with 500+ premium brands."
    },
    {
      year: "2022",
      title: "Technology Innovation",
      description: "Launched AI-powered recommendations and AR try-on features."
    },
    {
      year: "2023",
      title: "Pan-India Presence",
      description: "Now serving 500+ cities with 10M+ customers and 24/7 customer support."
    },
    {
      year: "2024",
      title: "Sustainability Focus",
      description: "Committed to eco-friendly packaging and carbon-neutral delivery."
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Redefining Online Shopping Experience
            </h1>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed opacity-90">
              India's most trusted platform for premium perfumes, thoughtful gifts, and authentic dates.
              Quality, authenticity, and customer satisfaction at the heart of everything we do.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/products"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
              >
                Shop Now
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-2"
              >
                <div className={`inline-flex p-4 rounded-full bg-${stat.color}-100 text-${stat.color}-600 mb-4`}>
                  {stat.icon}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs Section - Our Story, Mission, Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Tab Navigation */}
            <div className="flex justify-center gap-4 mb-12 flex-wrap">
              <button
                onClick={() => setActiveTab('story')}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${activeTab === 'story'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                Our Story
              </button>
              <button
                onClick={() => setActiveTab('mission')}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${activeTab === 'mission'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                <Target className="w-5 h-5 inline mr-2" />
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${activeTab === 'vision'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                <Eye className="w-5 h-5 inline mr-2" />
                Our Vision
              </button>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              {activeTab === 'story' && (
                <div className="prose max-w-none">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Journey</h2>
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p className="text-lg">
                      YourStore began in 2018 with a simple yet powerful vision: to make premium quality products
                      accessible to every Indian household. What started as a small team of passionate individuals
                      has now grown into one of India's most trusted e-commerce platforms.
                    </p>
                    <p className="text-lg">
                      Our founder, Rajesh Kumar, noticed a gap in the market for authentic, high-quality perfumes,
                      gifts, and dates. Too often, customers were disappointed by counterfeit products and poor
                      service. We set out to change that narrative.
                    </p>
                    <p className="text-lg">
                      From day one, we've been committed to three core principles: <strong>authenticity</strong>,
                      <strong> customer satisfaction</strong>, and <strong>innovation</strong>. Every product
                      on our platform is carefully vetted for quality. Every customer interaction is treated
                      with respect and care.
                    </p>
                    <p className="text-lg">
                      Today, we serve over 10 million customers across 500+ cities in India. But our journey
                      is far from over. We continue to innovate, expand, and most importantly, put our customers first.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'mission' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <Target className="w-8 h-8 text-blue-600" />
                    Our Mission
                  </h2>
                  <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      To democratize access to premium quality products across India by building a trusted,
                      technology-driven platform that prioritizes customer satisfaction, authenticity, and value.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                      <div className="bg-blue-50 p-6 rounded-xl">
                        <CheckCircle className="w-8 h-8 text-blue-600 mb-4" />
                        <h3 className="font-bold text-xl mb-3">Customer-Centric</h3>
                        <p className="text-gray-700">
                          Every decision is made with our customers' best interests in mind, ensuring
                          exceptional service at every touchpoint.
                        </p>
                      </div>
                      <div className="bg-green-50 p-6 rounded-xl">
                        <Shield className="w-8 h-8 text-green-600 mb-4" />
                        <h3 className="font-bold text-xl mb-3">Quality Assurance</h3>
                        <p className="text-gray-700">
                          Rigorous quality checks and partnerships with verified suppliers to guarantee
                          100% authentic products.
                        </p>
                      </div>
                      <div className="bg-purple-50 p-6 rounded-xl">
                        <TrendingUp className="w-8 h-8 text-purple-600 mb-4" />
                        <h3 className="font-bold text-xl mb-3">Continuous Growth</h3>
                        <p className="text-gray-700">
                          Constantly evolving our platform with the latest technology to enhance
                          shopping experience and convenience.
                        </p>
                      </div>
                      <div className="bg-pink-50 p-6 rounded-xl">
                        <Globe className="w-8 h-8 text-pink-600 mb-4" />
                        <h3 className="font-bold text-xl mb-3">Pan-India Reach</h3>
                        <p className="text-gray-700">
                          Making premium products accessible to customers in tier 1, 2, and 3 cities
                          across the entire country.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'vision' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <Eye className="w-8 h-8 text-purple-600" />
                    Our Vision
                  </h2>
                  <div className="space-y-6">
                    <p className="text-lg text-gray-700 leading-relaxed">
                      To become India's most loved and trusted e-commerce destination, setting new standards
                      in customer experience, product quality, and sustainable business practices.
                    </p>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-8 rounded-xl mt-8">
                      <h3 className="font-bold text-2xl mb-6 text-gray-800">Our 2030 Goals</h3>
                      <ul className="space-y-4">
                        <li className="flex items-start gap-3">
                          <Star className="w-6 h-6 text-yellow-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">
                            Serve <strong>50 million+ customers</strong> with a 5-star experience
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Globe className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">
                            Expand to <strong>every district</strong> in India with same-day delivery
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Lightbulb className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">
                            Achieve <strong>100% sustainable operations</strong> with eco-friendly packaging
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Users className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">
                            Empower <strong>10,000+ small businesses</strong> through our platform
                          </span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Award className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">
                            Lead innovation in <strong>AI-powered personalization</strong> and shopping experience
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide every decision we make and every interaction we have
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center"
              >
                <div className={`inline-flex p-4 rounded-full bg-${value.color}-100 text-${value.color}-600 mb-6`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline/Milestones Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Major milestones that shaped YourStore</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-200 to-purple-200"></div>

              {milestones.map((milestone, index) => (
                <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <div className="md:w-1/2 md:px-8">
                      <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                        <div className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full font-bold mb-4">
                          {milestone.year}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">{milestone.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>

                    {/* Circle Marker */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                    {/* Spacer */}
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose YourStore?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We go beyond just selling products – we build lasting relationships with our customers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Leadership</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden bg-gray-200">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{leader.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{leader.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join Millions of Happy Customers
          </h2>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Experience the YourStore difference today. Premium quality, authentic products,
            and exceptional service – all at your fingertips.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-lg"
            >
              Start Shopping
            </Link>
            <Link
              to="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-600 transition-all"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;