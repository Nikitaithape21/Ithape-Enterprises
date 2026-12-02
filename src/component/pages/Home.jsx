
import React, { useEffect, useState } from 'react';
import {
  Search, UserRound, ShoppingCart, Menu, X,
  ArrowRight, ChevronLeft, ChevronRight,
  Droplets, Paintbrush, Wrench, Sprout,
  ShieldCheck, Award, MapPin, Phone, Clock,
  Headset, ShoppingBag, Sparkles, CheckCircle2
} from 'lucide-react';

import '../CSS/Home.css';

const slides = [
  {
    tag: 'WELCOME TO ITHAPE ENTERPRISES',
    title: 'Everything You Need. All in One Place.',
    description: 'Explore electrical essentials, paints, plumbing products and agricultural equipment.',
    button: 'Explore Products',
    link: '/products',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=85'
  },
  {
    tag: 'PAINT • REFRESH • TRANSFORM',
    title: 'Bring New Colours to Your Home.',
    description: 'Discover paints and painting essentials for your next home improvement project.',
    button: 'Explore Paints',
    link: '/categories/paints',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1800&q=85'
  },
  {
    tag: 'FARMING & AGRICULTURE',
    title: 'The Right Equipment for Every Farm.',
    description: 'Explore useful agricultural machinery, motors, pipes and farming essentials.',
    button: 'Explore Agriculture',
    link: '/categories/agriculture',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800&q=85'
  }
];

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'All Products', path: '/products' },
  { name: 'Categories', path: '/categories' },
  { name: 'Brands', path: '/brands' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' }
];

const categories = [
  {
    title: 'Electrical & Water Pumps',
    description: 'Motors, pumps, wires and electrical essentials.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&q=85',
    link: '/categories/electrical'
  },
  {
    title: 'Asian Paints & Painting',
    description: 'Paints, primers, putty and painting accessories.',
    icon: Paintbrush,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&q=85',
    link: '/categories/paints'
  },
  {
    title: 'Plumbing & Pipes',
    description: 'Pipes, fittings, taps and plumbing essentials.',
    icon: Wrench,
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=900&q=85',
    link: '/categories/plumbing'
  },
  {
    title: 'Agriculture & Machinery',
    description: 'Farming equipment, machinery and useful tools.',
    icon: Sprout,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=85',
    link: '/categories/agriculture'
  }
];

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Quality Choices',
    description: 'Explore products for everyday requirements.'
  },
  {
    icon: ShoppingBag,
    title: 'Multiple Categories',
    description: 'Shop different essentials in one place.'
  },
  {
    icon: MapPin,
    title: 'Local Store',
    description: 'Visit us at Pandharwadi Phata.'
  },
  {
    icon: Headset,
    title: 'Customer Assistance',
    description: 'Get help with product enquiries.'
  }
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(current => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const previousSlide = () => {
    setActiveSlide(current => (current - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveSlide(current => (current + 1) % slides.length);
  };

  const handleSearch = event => {
    event.preventDefault();

    if (search.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(search.trim())}`;
    }
  };

  const slide = slides[activeSlide];

  return (
    <main className="home-page">

      {/* HEADER */}
      <header className="site-header">
        <div className="header-main">
          <div className="header-container">

            <a href="/" className="brand-logo">
              <span className="brand-mark">I</span>
              <span className="brand-text">
                <strong>ITHAPE</strong>
                <small>ENTERPRISES</small>
              </span>
            </a>

            <nav className="desktop-navigation">
              {navigation.map(item => (
                <a
                  key={item.name}
                  href={item.path}
                  className={item.name === 'Home' ? 'nav-link active' : 'nav-link'}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <form className="header-search" onSubmit={handleSearch}>
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search products"
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
                <button type="submit" aria-label="Search">
                  <ArrowRight size={16} />
                </button>
              </form>

              <a href="/login" className="header-action-link">
                <UserRound size={19} />
                <span>Account</span>
              </a>

              <a href="/cart" className="header-action-link cart-action">
                <ShoppingCart size={20} />
                <span>Cart</span>
                <small className="cart-count">0</small>
              </a>
            </div>

            <button
              className="mobile-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div className={`mobile-navigation ${menuOpen ? 'show' : ''}`}>
          {navigation.map(item => (
            <a
              key={item.name}
              href={item.path}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}

          <a href="/login" onClick={() => setMenuOpen(false)}>
            <UserRound size={17} /> Account / Login
          </a>

          <a href="/cart" onClick={() => setMenuOpen(false)}>
            <ShoppingCart size={17} /> Shopping Cart
          </a>

          <form className="mobile-search" onSubmit={handleSearch}>
            <Search size={17} />
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={event => setSearch(event.target.value)}
              aria-label="Search products"
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </header>

      {/* PROMOTIONAL SLIDESHOW */}
      <section className="offer-slider" aria-label="Promotional slideshow">
        <div
          className="offer-background"
          style={{ backgroundImage: `url("${slide.image}")` }}
          key={slide.image}
        />

        <div className="offer-overlay" />

        <div className="offer-content" key={slide.title}>
          <div className="offer-kicker">
            <span />
            {slide.tag}
          </div>

          <h1>{slide.title}</h1>
          <p>{slide.description}</p>

          <a href={slide.link} className="home-primary-btn">
            {slide.button} <ArrowRight size={18} />
          </a>
        </div>

        <button className="slider-arrow slider-prev" onClick={previousSlide} aria-label="Previous slide">
          <ChevronLeft size={22} />
        </button>

        <button className="slider-arrow slider-next" onClick={nextSlide} aria-label="Next slide">
          <ChevronRight size={22} />
        </button>

        <div className="slider-footer">
          <div className="slider-counter">
            <strong>0{activeSlide + 1}</strong>
            <span>/ 0{slides.length}</span>
          </div>

          <div className="slider-dots">
            {slides.map((item, index) => (
              <button
                key={item.tag}
                className={activeSlide === index ? 'active' : ''}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="welcome-section home-container">
        <div className="welcome-text">
          <span className="section-eyebrow">YOUR LOCAL SHOPPING DESTINATION</span>

          <h2>
            Practical Products.
            <span> Everyday Solutions.</span>
          </h2>

          <p>
            From electrical essentials and Asian Paints to plumbing supplies
            and agricultural machinery, explore a range of useful products
            for your home, work and farm.
          </p>

          <div className="welcome-actions">
            <a href="/products" className="home-primary-btn">
              Browse Products <ArrowRight size={17} />
            </a>
            <a href="/about" className="home-text-btn">About Our Store</a>
          </div>

          <div className="welcome-trust">
            <span><CheckCircle2 size={16} /> Multiple product categories</span>
            <span><CheckCircle2 size={16} /> Local store assistance</span>
          </div>
        </div>

        <div className="welcome-visual">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1100&q=85"
            alt="Modern home interior"
          />

          <div className="welcome-image-label">
            <span className="welcome-label-icon"><Sparkles size={19} /></span>
            <div>
              <strong>Everything in one place</strong>
              <small>Explore our store categories</small>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES - NUMBERS REMOVED */}
      <section className="category-section section-padding">
        <div className="home-container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">EXPLORE OUR COLLECTION</span>
              <h2>Shop by Category</h2>
              <p>Find the right essentials for your everyday needs.</p>
            </div>

            <a href="/categories" className="section-view-link">
              View all categories <ArrowRight size={17} />
            </a>
          </div>

          <div className="category-grid">
            {categories.map(category => {
              const Icon = category.icon;

              return (
                <a href={category.link} className="category-card" key={category.title}>
                  <div className="category-image">
                    <img src={category.image} alt={category.title} loading="lazy" />
                    <span className="category-icon"><Icon size={21} /></span>
                  </div>

                  <div className="category-info">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <span className="category-explore">
                      Explore category <ArrowRight size={15} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brand-section section-padding">
        <div className="home-container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">OUR BRAND COLLECTION</span>
              <h2>Shop by Brand</h2>
              <p>Discover the brands available in our store.</p>
            </div>
          </div>

          <div className="brand-list">
            <a href="/categories/paints" className="brand-card asian-brand-card">
              <div className="brand-card-top">
                <span className="brand-small-label">PAINTS & COLOURS</span>
                <ArrowRight size={19} />
              </div>

              <div className="asian-brand">ASIAN PAINTS</div>
              <p>Explore painting products and home colour solutions.</p>

              <span className="brand-explore">
                Explore collection <ArrowRight size={15} />
              </span>
            </a>

            <div className="brand-note">
              <div className="brand-note-icon"><Award size={25} /></div>
              <div>
                <span className="brand-small-label">MORE TO DISCOVER</span>
                <h3>More brands coming soon</h3>
                <p>Additional brands will appear here as your store catalogue is added.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section section-padding">
        <div className="home-container">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">OUR STORE COLLECTION</span>
              <h2>Featured Products</h2>
              <p>Explore useful products from our store catalogue.</p>
            </div>

            <a href="/products" className="section-view-link">
              View products <ArrowRight size={17} />
            </a>
          </div>

          <div className="featured-placeholder">
            <div className="featured-icon"><ShoppingBag size={30} /></div>
            <span className="section-eyebrow">PRODUCT COLLECTION</span>
            <h3>Your next essential is waiting.</h3>
            <p>
              Product images, names, actual prices and availability will appear
              here when your store inventory is connected.
            </p>
            <a href="/products" className="home-outline-btn">
              Browse all products <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* AGRICULTURE */}
      <section className="agriculture-section">
        <div className="home-container agriculture-content">
          <div className="agriculture-image">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1100&q=85"
              alt="Agricultural farmland"
              loading="lazy"
            />
            <span className="agriculture-image-caption">
              Solutions for everyday farming needs
            </span>
          </div>

          <div className="agriculture-text">
            <span className="section-eyebrow">FOR FARMING & AGRICULTURE</span>
            <h2>Supporting Your Work in the Field.</h2>

            <p>
              Explore agricultural machinery, farming tools, motors, pipes
              and useful equipment for everyday farm work.
            </p>

            <ul>
              <li><CheckCircle2 size={17} /> Agricultural machinery</li>
              <li><CheckCircle2 size={17} /> Pumps, motors and pipes</li>
              <li><CheckCircle2 size={17} /> Farming tools and equipment</li>
            </ul>

            <a href="/categories/agriculture" className="home-primary-btn">
              Explore Agriculture <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section section-padding">
        <div className="home-container">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-eyebrow">THE ITHAPE EXPERIENCE</span>
              <h2>Shopping Made Simple</h2>
              <p>Explore everyday essentials across multiple categories.</p>
            </div>
          </div>

          <div className="why-grid">
            {benefits.map(benefit => {
              const Icon = benefit.icon;

              return (
                <div className="why-card" key={benefit.title}>
                  <div className="why-icon"><Icon size={23} /></div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-strip">
        <div className="home-container contact-strip-content">
          <div>
            <span className="contact-kicker">WE ARE HERE TO HELP</span>
            <h2>Looking for something specific?</h2>
            <p>Contact Ithape Enterprises for product enquiries.</p>
          </div>

          <a href="/contact" className="home-light-btn">
            Contact Us <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="home-container footer-grid">
          <div className="footer-about">
            <a href="/" className="footer-logo">
              <span>ITHAPE</span>
              <small>ENTERPRISES</small>
            </a>

            <p>
              Electrical essentials, paints, plumbing products and
              agricultural equipment for your everyday needs.
            </p>

            <div className="footer-location">
              <MapPin size={16} />
              <span>Pandharwadi Phata, Patoda, Beed, Maharashtra</span>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/products">All Products</a>
            <a href="/about">About Us</a>
            <a href="/contact">Contact Us</a>
          </div>

          <div className="footer-column">
            <h3>Categories</h3>
            <a href="/categories/electrical">Electrical</a>
            <a href="/categories/paints">Asian Paints</a>
            <a href="/categories/plumbing">Plumbing</a>
            <a href="/categories/agriculture">Agriculture</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Store Information</h3>
            <p><MapPin size={15} /> Pandharwadi Phata, Patoda, Beed</p>
            <p><Phone size={15} /> Contact details to be added</p>
            <p><Clock size={15} /> Store timings to be confirmed</p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="home-container footer-bottom-content">
            <p>© {new Date().getFullYear()} Ithape Enterprises. All rights reserved.</p>
            <span>Made for everyday essentials.</span>
          </div>
        </div>
      </footer>

    </main>
  );
}

export default Home;
