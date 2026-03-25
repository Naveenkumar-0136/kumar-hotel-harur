import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: KumarHotel,
})

const menuItems = {
  breakfast: [
    {
      name: 'Idly',
      description: 'Soft, fluffy steamed rice cakes served with sambar and coconut chutney',
      price: '₹40',
      emoji: '🍚',
    },
    {
      name: 'Dosa',
      description: 'Crispy golden crepe made from fermented rice and lentil batter',
      price: '₹50',
      emoji: '🥞',
    },
    {
      name: 'Masala Dosa',
      description: 'Crispy dosa filled with spiced potato masala, served with chutneys',
      price: '₹70',
      emoji: '🥞',
    },
    {
      name: 'Vada',
      description: 'Crispy fried lentil donuts, perfect with sambar and chutney',
      price: '₹30',
      emoji: '🍩',
    },
    {
      name: 'Pongal',
      description: 'Comforting rice and lentil porridge seasoned with ghee and black pepper',
      price: '₹60',
      emoji: '🍲',
    },
    {
      name: 'Upma',
      description: 'Savory semolina breakfast dish with vegetables and tempering',
      price: '₹40',
      emoji: '🥣',
    },
  ],
  lunch: [
    {
      name: 'Porota with Salna',
      description: 'Layered flaky flatbread served with spicy vegetable salna gravy',
      price: '₹80',
      emoji: '🫓',
    },
    {
      name: 'Egg Curry',
      description: 'Hard-boiled eggs in rich, aromatic onion-tomato gravy',
      price: '₹90',
      emoji: '🥚',
    },
    {
      name: 'Egg Fry',
      description: 'Pan-fried eggs with spices, onions, and green chili',
      price: '₹70',
      emoji: '🍳',
    },
    {
      name: 'Egg Masala',
      description: 'Spiced egg preparation with bold masala sauce',
      price: '₹85',
      emoji: '🥚',
    },
    {
      name: 'Egg Bhurji',
      description: 'Scrambled eggs cooked with onion, tomato, and spices',
      price: '₹75',
      emoji: '🍳',
    },
    {
      name: 'Meals (Full)',
      description: 'Rice, sambar, rasam, 3 curries, papad, and dessert',
      price: '₹120',
      emoji: '🍛',
    },
  ],
  snacks: [
    {
      name: 'Fish Fry',
      description: 'Fresh fish marinated with spices and shallow fried to perfection',
      price: '₹120',
      emoji: '🐟',
    },
    {
      name: 'Chicken 65',
      description: 'Spicy deep-fried chicken with curry leaves and red chili',
      price: '₹130',
      emoji: '🍗',
    },
    {
      name: 'Gobi Manchurian',
      description: 'Crispy cauliflower in Indo-Chinese spicy sauce',
      price: '₹90',
      emoji: '🥦',
    },
    {
      name: 'Samosa',
      description: 'Crispy pastry filled with spiced potato and peas',
      price: '₹20',
      emoji: '🥟',
    },
    {
      name: 'Bajji',
      description: 'Assorted vegetables dipped in spiced chickpea batter and fried',
      price: '₹30',
      emoji: '🫘',
    },
    {
      name: 'Bonda',
      description: 'Round fried snack with spiced potato filling',
      price: '₹25',
      emoji: '⚾',
    },
  ],
}

const reviews = [
  {
    name: 'Ramesh Kumar',
    rating: 5,
    text: 'Best idly dosa in the whole area! The sambar is absolutely divine. Been coming here for 10 years.',
    date: 'March 2024',
  },
  {
    name: 'Priya Nair',
    rating: 5,
    text: 'The fish fry here is legendary. Fresh catch every day, perfectly spiced. Must try!',
    date: 'February 2024',
  },
  {
    name: 'Suresh Babu',
    rating: 5,
    text: 'Affordable prices with authentic taste. The full meals are filling and delicious.',
    date: 'January 2024',
  },
  {
    name: 'Kavitha S',
    rating: 4,
    text: 'Love the egg masala here. Hygienically prepared and tastes just like home cooking.',
    date: 'March 2024',
  },
]

const timings = [
  { meal: 'Breakfast', time: '7:00 AM – 11:00 AM', emoji: '🌅', color: 'bg-amber-50 border-amber-200' },
  { meal: 'Lunch', time: '12:00 PM – 3:00 PM', emoji: '☀️', color: 'bg-orange-50 border-orange-200' },
  { meal: 'Evening Snacks', time: '4:00 PM – 8:00 PM', emoji: '🌆', color: 'bg-red-50 border-red-200' },
  { meal: 'Dinner', time: '8:00 PM – 10:00 PM', emoji: '🌙', color: 'bg-yellow-50 border-yellow-200' },
]

const combos = [
  {
    name: 'Morning Combo',
    items: '2 Idly + 1 Vada + Sambar + 2 Chutneys',
    price: '₹80',
    tag: 'Best Value',
  },
  {
    name: 'Lunch Special',
    items: '2 Porota + Egg Curry + Salna',
    price: '₹110',
    tag: 'Popular',
  },
  {
    name: 'Snacks Platter',
    items: 'Fish Fry + Chicken 65 + Bajji (5 pcs)',
    price: '₹200',
    tag: 'Must Try',
  },
  {
    name: 'Family Meals',
    items: '4 Full Meals with extra rice and papad',
    price: '₹420',
    tag: 'Family',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? 'text-amber-400' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </div>
  )
}

function MenuCard({ item }: { item: { name: string; description: string; price: string; emoji: string } }) {
  return (
    <div className="bg-white rounded-xl border border-orange-100 p-5 hover:shadow-md hover:border-orange-300 transition-all duration-200">
      <div className="text-3xl mb-3">{item.emoji}</div>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-gray-800 text-lg">{item.name}</h3>
        <span className="text-orange-600 font-bold text-lg ml-2 shrink-0">{item.price}</span>
      </div>
      <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
    </div>
  )
}

function KumarHotel() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-orange-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍽️</span>
            <span className="text-xl font-bold text-orange-600">Kumar Hotel</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#menu" className="hover:text-orange-600 transition-colors">Menu</a>
            <a href="#timings" className="hover:text-orange-600 transition-colors">Timings</a>
            <a href="#about" className="hover:text-orange-600 transition-colors">About</a>
            <a href="#offers" className="hover:text-orange-600 transition-colors">Offers</a>
            <a href="#reviews" className="hover:text-orange-600 transition-colors">Reviews</a>
            <a href="#contact" className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative bg-gradient-to-br from-orange-600 via-red-500 to-amber-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 text-9xl flex flex-wrap gap-8 p-8 pointer-events-none select-none" aria-hidden>
          {['🍛','🥘','🍲','🥞','🍗','🐟','🥚','🍳','🫓','🌶️','🧅','🧄'].map((e, i) => (
            <span key={i}>{e}</span>
          ))}
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-28 text-center">
          <div className="inline-block bg-white/20 backdrop-blur text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Since 1998 • 25+ Years of Excellence
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow">
            🍽️ Kumar Hotel
          </h1>
          <p className="text-xl md:text-2xl font-light mb-4 max-w-2xl mx-auto opacity-95">
            Taste the Tradition — Authentic South Indian Flavours, Every Day
          </p>
          <p className="text-base opacity-80 mb-10 max-w-xl mx-auto">
            Fresh ingredients. Time-tested recipes. Served with love since 1998.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#menu" className="bg-white text-orange-600 font-bold px-8 py-3 rounded-full hover:bg-orange-50 transition-colors shadow-lg">
              View Menu
            </a>
            <a href="#contact" className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white/10 transition-colors">
              Make a Reservation
            </a>
          </div>
        </div>
      </section>

      {/* TIMINGS */}
      <section id="timings" className="bg-amber-50 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Opening Hours</h2>
          <p className="text-center text-gray-500 mb-10">We're open every day to serve you</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {timings.map((t) => (
              <div key={t.meal} className={`${t.color} border-2 rounded-2xl p-6 text-center`}>
                <div className="text-3xl mb-2">{t.emoji}</div>
                <div className="font-bold text-gray-800 mb-1">{t.meal}</div>
                <div className="text-orange-600 font-semibold text-sm">{t.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Our Menu</h2>
          <p className="text-center text-gray-500 mb-14">Made fresh daily with the finest ingredients</p>

          {/* Breakfast */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🌅</span>
              <h3 className="text-2xl font-bold text-orange-600">Breakfast</h3>
              <span className="text-sm text-gray-400">7 AM – 11 AM</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.breakfast.map((item) => <MenuCard key={item.name} item={item} />)}
            </div>
          </div>

          {/* Lunch */}
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">☀️</span>
              <h3 className="text-2xl font-bold text-red-600">Lunch</h3>
              <span className="text-sm text-gray-400">12 PM – 3 PM</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.lunch.map((item) => <MenuCard key={item.name} item={item} />)}
            </div>
          </div>

          {/* Evening Snacks */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🌆</span>
              <h3 className="text-2xl font-bold text-amber-600">Evening Snacks</h3>
              <span className="text-sm text-gray-400">4 PM – 8 PM</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.snacks.map((item) => <MenuCard key={item.name} item={item} />)}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Food Gallery</h2>
          <p className="text-center text-gray-500 mb-12">A feast for the eyes before it's a feast for the soul</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { label: 'Idly & Sambar', emoji: '🍚', bg: 'from-amber-100 to-amber-200' },
              { label: 'Masala Dosa', emoji: '🥞', bg: 'from-yellow-100 to-yellow-200' },
              { label: 'Vada', emoji: '🍩', bg: 'from-orange-100 to-orange-200' },
              { label: 'Full Meals', emoji: '🍛', bg: 'from-red-100 to-red-200' },
              { label: 'Fish Fry', emoji: '🐟', bg: 'from-amber-100 to-orange-200' },
              { label: 'Chicken 65', emoji: '🍗', bg: 'from-orange-100 to-red-200' },
              { label: 'Egg Masala', emoji: '🥚', bg: 'from-yellow-100 to-amber-200' },
              { label: 'Porota', emoji: '🫓', bg: 'from-red-100 to-orange-200' },
            ].map((item) => (
              <div
                key={item.label}
                className={`bg-gradient-to-br ${item.bg} rounded-2xl aspect-square flex flex-col items-center justify-center gap-2 border border-orange-200 hover:scale-105 transition-transform duration-200 cursor-pointer`}
              >
                <span className="text-5xl">{item.emoji}</span>
                <span className="text-sm font-semibold text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section id="offers" className="py-20 bg-gradient-to-br from-red-600 to-orange-500 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Special Combos & Offers</h2>
          <p className="text-center opacity-80 mb-12">Get more value with our handpicked combo deals</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {combos.map((combo) => (
              <div key={combo.name} className="bg-white/15 backdrop-blur rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-colors">
                <div className="inline-block bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {combo.tag}
                </div>
                <h3 className="font-bold text-lg mb-2">{combo.name}</h3>
                <p className="text-sm opacity-80 mb-4 leading-relaxed">{combo.items}</p>
                <div className="text-2xl font-extrabold text-amber-300">{combo.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">About Kumar Hotel</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded in 1998, Kumar Hotel has been a cornerstone of authentic South Indian cuisine in our community for over 25 years. What started as a small breakfast stall has grown into a beloved full-service hotel known across the region.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our recipes have been passed down through generations, preserving the true flavors of traditional Tamil Nadu cuisine. Every dish is prepared with hand-picked spices, fresh produce sourced daily, and cooked with the same love and care that our founder brought to every meal.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { value: '25+', label: 'Years of Excellence' },
                  { value: '500+', label: 'Daily Customers' },
                  { value: '50+', label: 'Menu Items' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-orange-50 rounded-xl p-4">
                    <div className="text-2xl font-extrabold text-orange-600">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🌿', title: 'Fresh Ingredients', desc: 'Sourced daily from local markets for peak freshness' },
                { icon: '📜', title: 'Authentic Recipes', desc: 'Traditional recipes preserved for over 25 years' },
                { icon: '💰', title: 'Affordable Prices', desc: 'Quality food that fits every pocket' },
                { icon: '✨', title: 'Hygienic Kitchen', desc: 'FSSAI certified, spotlessly clean kitchen' },
              ].map((f) => (
                <div key={f.title} className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-5 border border-orange-100">
                  <div className="text-3xl mb-2">{f.icon}</div>
                  <h3 className="font-bold text-gray-800 mb-1">{f.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-20 bg-amber-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">What Our Customers Say</h2>
          <p className="text-center text-gray-500 mb-12">Thousands of happy customers, every day</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((review) => (
              <div key={review.name} className="bg-white rounded-2xl p-6 border border-orange-100 shadow-sm">
                <StarRating rating={review.rating} />
                <p className="text-gray-600 text-sm leading-relaxed my-4">"{review.text}"</p>
                <div className="border-t border-gray-100 pt-3">
                  <div className="font-semibold text-gray-800 text-sm">{review.name}</div>
                  <div className="text-gray-400 text-xs">{review.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Find Us & Reach Out</h2>
          <p className="text-center text-gray-500 mb-12">We'd love to hear from you</p>
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Details + Map */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">📍</span>
                <div>
                  <div className="font-bold text-gray-800">Address</div>
                  <div className="text-gray-600">45, Main Bazaar Street,<br />Near Bus Stand, Madurai – 625001,<br />Tamil Nadu, India</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">📞</span>
                <div>
                  <div className="font-bold text-gray-800">Phone</div>
                  <div className="text-gray-600">+91 98765 43210<br />+91 94321 56789</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">⏰</span>
                <div>
                  <div className="font-bold text-gray-800">Hours</div>
                  <div className="text-gray-600">Open Daily: 7:00 AM – 10:00 PM</div>
                </div>
              </div>
              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-2xl h-48 flex flex-col items-center justify-center border-2 border-dashed border-orange-300 gap-2">
                <span className="text-4xl">🗺️</span>
                <p className="text-gray-600 font-medium">Map Location</p>
                <p className="text-sm text-gray-400">45, Main Bazaar Street, Madurai</p>
              </div>
            </div>

            {/* Reservation Form */}
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Table Reservation</h3>
              <form
                name="reservation"
                method="POST"
                data-netlify="true"
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="reservation" />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full border border-orange-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full border border-orange-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input
                      type="date"
                      name="date"
                      required
                      className="w-full border border-orange-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                    <select
                      name="guests"
                      className="w-full border border-orange-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 bg-white"
                    >
                      {[1,2,3,4,5,6,7,8].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'People'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Any dietary requirements or special requests..."
                    className="w-full border border-orange-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-14">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🍽️</span>
                <span className="text-xl font-bold text-orange-400">Kumar Hotel</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Authentic South Indian cuisine served with love since 1998. Your favourite hotel, always.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {['Menu', 'Timings', 'About Us', 'Special Offers', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-orange-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📍 45, Main Bazaar Street, Madurai</li>
                <li>📞 +91 98765 43210</li>
                <li>⏰ Daily: 7 AM – 10 PM</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {['📘 Facebook', '📸 Instagram', '🐦 Twitter'].map((s) => (
                  <span key={s} className="bg-gray-800 hover:bg-orange-600 cursor-pointer transition-colors rounded-lg px-3 py-1.5 text-xs">
                    {s}
                  </span>
                ))}
              </div>
              <div className="mt-4 bg-orange-900/30 rounded-xl p-3 border border-orange-800/40">
                <p className="text-xs text-orange-300 font-medium">⭐ Rated 4.8/5 on Google</p>
                <p className="text-xs text-gray-400 mt-1">1,200+ happy reviews</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © 2024 Kumar Hotel. All rights reserved. | FSSAI License No. 12345678901234
          </div>
        </div>
      </footer>
    </div>
  )
}
