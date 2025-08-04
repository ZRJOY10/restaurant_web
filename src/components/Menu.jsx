import { useState } from 'react'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('appetizers')

  const categories = [
    { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
    { id: 'mains', name: 'Main Courses', icon: '🍽️' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' },
  ]

  const menuItems = {
    appetizers: [
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls filled with truffle and parmesan, served with marinara sauce',
        price: '650 BDT',
        image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Burrata Caprese',
        description: 'Fresh burrata with heirloom tomatoes, basil oil, and aged balsamic',
        price: '550 BDT',
        image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Chicken Satay',
        description: 'Grilled chicken skewers with peanut sauce and cucumber salad',
        price: '450 BDT',
        image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Crispy Calamari',
        description: 'Golden fried squid rings with spicy marinara sauce',
        price: '500 BDT',
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    mains: [
      {
        name: 'Grilled Beef Steak',
        description: 'Premium beef steak with roasted vegetables and red wine reduction',
        price: '950 BDT',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon with lemon herb crust and asparagus',
        price: '850 BDT',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Chicken Parmesan',
        description: 'Breaded chicken breast with marinara sauce and melted cheese',
        price: '750 BDT',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Seafood Pasta',
        description: 'Fresh pasta with mixed seafood in white wine sauce',
        price: '800 BDT',
        image: 'https://images.unsplash.com/photo-1563379091339-03246963d0a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    desserts: [
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: '350 BDT',
        image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers',
        price: '400 BDT',
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Fresh Fruit Tart',
        description: 'Crispy pastry shell with custard and seasonal fresh fruits',
        price: '320 BDT',
        image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ],
    beverages: [
      {
        name: 'Fresh Mango Juice',
        description: 'Freshly squeezed sweet mango juice',
        price: '180 BDT',
        image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Iced Coffee',
        description: 'Premium coffee beans served cold with cream',
        price: '220 BDT',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Fresh Lemonade',
        description: 'Refreshing lemonade with fresh mint leaves',
        price: '150 BDT',
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      },
      {
        name: 'Green Tea',
        description: 'Premium organic green tea with honey',
        price: '120 BDT',
        image: 'https://images.unsplash.com/photo-1558618666-fbd1c2c021e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
      }
    ]
  }

  return (
    <section id="menu" className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent font-semibold text-xl mb-4">Our Menu</span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-gray-800 mt-2 mb-8">
            Culinary <span className="bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">Masterpieces</span>
          </h2>
          <p className="text-gray-600 text-xl max-w-4xl mx-auto leading-relaxed">
            Discover our carefully curated menu featuring the finest ingredients and innovative cooking techniques
          </p>
        </div>

        {/* Enhanced Category Tabs */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative flex items-center space-x-3 px-8 py-4 rounded-2xl font-semibold transition-all duration-500 transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-2xl shadow-primary-500/30'
                  : 'bg-white text-gray-600 hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 shadow-lg hover:shadow-xl border border-gray-100'
              }`}
            >
              <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
              <span className="text-lg">{category.name}</span>
              {activeCategory === category.id && (
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Enhanced Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {menuItems[activeCategory].map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm">
                    {item.price}
                  </span>
                </div>
                <div className="absolute inset-0 border-2 border-primary-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 m-2"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold bg-gradient-to-r from-primary-500 to-primary-600 bg-clip-text text-transparent">{item.price}</span>
                  <button className="relative bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden group">
                    <span className="relative z-10">Order Now</span>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-heading font-bold text-gray-800 mb-4">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-gray-600 mb-6">
              Our chefs are happy to accommodate special dietary requirements and custom requests
            </p>
            <a
              href="#contact"
              className="inline-block bg-primary-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-600 transition-colors duration-300"
            >
              Contact Our Chef
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Menu
