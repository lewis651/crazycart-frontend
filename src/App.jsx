import { useEffect, useRef, useState } from 'react'
import './App.css'
import { products, shopCategories } from './catalog'
import land1 from './assets 2/land1.webp'
import land2 from './assets 2/land2.png'
import land3 from './assets 2/land3.png'
import heroImage from './assets 2/hero.jpeg'
import crewImage1 from './assets 2/img1.jpg'
import crewImage2 from './assets 2/img2.jpeg'
import crewImage3 from './assets 2/img3.jpeg'
import crewImage4 from './assets 2/img4.jpg'
import helmetImage from './assets 2/parts1.jpg'
import cartVideo1 from './assets 2/cart1.mp4'
import cartVideo2 from './assets 2/cart2.mp4'
import cartVideo3 from './assets 2/cart3.mp4'
import cartVideo4 from './assets 2/cart4.mp4'
import cartVideo5 from './assets 2/cart5.mp4'
import AccountPage from './AccountPage'
import AdminPage from './AdminPage'
import PolicyPage from './policy'
import SupportPage from './SupportPage'
import TermsAndConditionsPage from './terms and conditions'

const availablePartSlugs = new Set([
  'front-fork-complete-assembly-xl-only',
  'rear-bumper-bar-xl-only',
  'hand-lever-xl-only',
  'travel-lever-xl-only',
  'electronic-controller-unit',
  'battery-charger',
  'tire',
  'brake-assembly',
  'accelerator-pedal-assembly',
  'crazy-cart-helmet',
  'steering-wheel',
  'rear-wheel-set',
  'seat-xl-only',
  'wheel-hub',
])

const parts = [
  ['Handle Grip', 10, 'part-handle-grip.webp', 'handle-grip'],
  ['Charging Wire Assembly', 15, 'part-charging-wire.webp', 'charging-wire-assembly'],
  ['ON/OFF Swtch', 15, 'part-on-off-switch.webp', 'on-off-swtch'],
  ['Inner Tube', 20, 'part-inner-tube.webp', 'inner-tube'],
  ['Accelerator Pedal Cover', 20, 'part-accelerator-cover.webp', 'accelerator-pedal-cover'],
  ['Rear Bumper Bearing Cover', 20, 'part-rear-bumper-cover.webp', 'rear-bumper-bearing-cover'],
  ['Rear Wheel Fork', 25, 'part-rear-wheel-fork.webp', 'rear-wheel-fork'],
  ['Rear Wheel (single unit)', 25, 'part-rear-wheel.webp', 'rear-wheel-single-unit'],
  ['Chain (XL Only)', 25, 'part-chain.webp', 'chain-xl-only'],
  ['Sprocket', 25, 'part-sprocket.webp', 'sprocket'],
  ['Chain Tension Wheel', 25, 'part-chain-tension-wheel.webp', 'chain-tension-wheel'],
  ['Disc Brake Rotor', 25, 'part-brake-rotor.webp', 'disc-brake-rotor'],
  ['Brake Lever', 25, 'part-brake-lever.webp', 'brake-lever'],
  ['Brake Line', 25, 'part-brake-cable.webp', 'brake-line'],
  ['Rear Bumper Bearing', 25, 'part-rear-bumper-bearing.webp', 'rear-bumper-bearing'],
  ['Front Wheel (single unit)', 25, 'part-front-wheel.webp', 'front-wheel-single-unit'],
  ['Rear Bumper Bar (XL Only)', 119, 'rear_bumper.webp', 'rear-bumper-bar-xl-only'],
  ['Hand Lever (XL Only)', 60, 'hand_lever.webp', 'hand-lever-xl-only'],
  ['Travel Lever (XL Only)', 60, 'travel_lever.webp', 'travel-lever-xl-only'],
  ['Brake Assembly', 30, 'brake_assembly.webp', 'brake-assembly'],
  ['Steering Wheel', 50, 'steering_wheel.webp', 'steering-wheel'],
  ['Power Display', 30, 'power_display.webp', 'power-display'],
  ['Battery Charger', 40, 'charger.webp', 'battery-charger'],
  ['Electronic Controller Unit', 60, 'ecu.webp', 'electronic-controller-unit'],
  ['Rear Wheel Set', 50, 'rear_wheel_set.webp', 'rear-wheel-set'],
  ['Tire', 30, 'tire.webp', 'tire'],
  ['Wheel Hub', 50, 'wheel_hub.webp', 'wheel-hub'],
  ['Seat (XL Only)', 45, 'seat.webp', 'seat-xl-only'],
  ['Accelerator Pedal Assembly', 30, 'accelerator_assembly.webp', 'accelerator-pedal-assembly'],
  ['Front Fork Complete Assembly (XL Only)', 649, 'front_fork_assembly.webp', 'front-fork-complete-assembly-xl-only'],
  ['Crazy Cart Helmet', 50, helmetImage, 'crazy-cart-helmet'],
].map(([name, price, image, slug]) => ({
  name,
  price,
  image: image.startsWith('part-')
    ? `/images/${image}`
    : image.startsWith('/')
      ? image
      : `https://cdn.shopify.com/s/files/1/0724/1328/2500/files/${image}`,
  slug,
  isPart: true,
  available: availablePartSlugs.has(slug),
  fitment: slug === 'crazy-cart-helmet'
    ? 'All riders'
    : name.includes('XL Only') ? 'CrazyCart XL' : 'CrazyCart Standard and XL',
}))
const allProducts = [...products, ...parts]

const features = [
  {
    title: '500W, 36V Powertrain',
    text: 'Instant acceleration for clean breakaways.',
    image: land1,
  },
  {
    title: 'LED Battery Indicator',
    text: 'Quickly view your battery level.',
    image: '/images/battery.webp',
  },
  {
    title: 'Precision Drift Control',
    text: 'Smooth transitions and responsive steering.',
    image: land2,
  },
  {
    title: 'Disc Brakes',
    text: 'Confident stopping power on every run.',
    image: land3,
  },
]

const actionVideos = [cartVideo1, cartVideo2, cartVideo3, cartVideo4, cartVideo5]

const reviews = [
  {
    name: 'Nathaniel sache',
    text: 'I was a beginner but got used to it pretty fast. Picked up a standard sized one and liked the power from 36v setup. Had to tighten the brake lever a little after use but then went back to sliding around like a madman. The matte black looks nice in person.',
  },
  {
    name: 'Lucas',
    text: 'It’s a good value and build quality is better than I expected. Battery could last a bit longer at full throttle but honestly it’s more than enough for a solid session.',
  },
  {
    name: 'Claire Whitman',
    text: 'Got this for my 15 year old but I’ll be honest.. I ride it more than he does. Handles nice on smooth surfaces, the battery life is decent, and the speed is faster than expected.',
  },
  {
    name: 'Rob S.',
    text: 'I picked up the XL version for a bit of extra legroom and it’s perfect. I’m 6’2” and fit comfortably. The torque surprised me. Drifting around smooth concrete is ridiculously fun. Thanks',
  },
  {
    name: 'Emilo sanchez',
    text: 'shipping took a while but worth it cause its fast and fun. me and my brother are lovin it and made an obstacle course for it',
  },
  {
    name: 'Evans',
    text: 'I bought the cart on a whim and its been great. Its good fun and havent felt the need to upgrade it further. I have been ripping it around my neighborhood and it is easily the most fun I’ve had on wheels in years',
  },
]

const imageGallery = [
  crewImage1,
  crewImage2,
  crewImage3,
  crewImage4,
]
const tiktokProfileUrl = 'https://www.tiktok.com/@crazycartsus?_r=1&_t=ZS-9CWytuLe9H3'

const faqSections = [
  {
    title: 'ORDERS & SHIPPING',
    questions: [
      ['How long does it take to process my order?', 'Orders are typically processed within 1-2 business days.'],
      ['How long does shipping take?', 'Shipping times vary by location, but sea freight delivery typically takes up to 50 days. Expedited shipping is available for US customers which can take between 3-10 business days.'],
      ['Do you ship internationally?', 'Yes, we ship to most countries worldwide. Please see our Shipping page for more details.'],
      ['How much does shipping cost?', 'Free sea freight shipping is available when you order two or more carts. Shipping costs for smaller orders are shown at checkout. Parts being sent for warranty claims will be sent via Air Express.'],
      ['Can I track my order?', 'You’ll receive a tracking number once your order ships. Tracking will show progress during sea freight transit and then update again when handed to a local carrier for final delivery.'],
      ['What happens if my package is delayed?', 'If your package is significantly delayed, please reach out to our support team. We’re here to help investigate the issue and provide an update or resolution as quickly as possible.'],
      ['Do you offer expedited shipping?', 'Expedited shipping is currently available for US customers and is automatically selected at Checkout. The expected delivery window is 3-10 business days.'],
      ["What should I do if my order hasn't arrived?", 'If your order hasn’t arrived within the expected timeframe, please contact us with your order number. We’ll look into it right away and keep you updated.'],
      ['Can I request delivery to a freight forwarder?', 'Yes, we can ship to freight forwarders within supported regions. Once the package is delivered to the forwarder, we are no longer responsible for tracking or handling beyond that point.'],
    ],
  },
  {
    title: 'RETURNS & EXCHANGES',
    questions: [
      ['What is your return policy?', 'We accept returns within 15 days of delivery for items that are unused, unassembled, and in their original packaging. Return shipping costs are deducted from the refund unless the item is defective. A restocking fee of up to 20% may apply if original packaging or components are missing.'],
      ['How do I start a return?', 'Contact CrazyCart Support for a return authorization and shipping label. Repack the product securely in the original box and ship within 7 days after receiving the return label.'],
      ['Are returns free?', 'Return shipping costs are the buyer’s responsibility and will be deducted from the refund unless the product arrived damaged or defective.'],
      ['Can I exchange my product for a different model or size?', 'We do not currently offer direct exchanges. Please start a return for the original item, if eligible, and place a new order for the desired product.'],
      ['How long does it take to receive my refund?', 'Refunds are processed within 5–7 business days after inspection. Processing times may vary depending on your bank or payment provider.'],
    ],
  },
  {
    title: 'CANCELLATIONS & MODIFICATIONS',
    questions: [
      ['Can I cancel my order after placing it?', 'Orders can be cancelled within 24 hours of placement. After this period, orders enter processing and cannot be cancelled. Contact our support team immediately with your order number.'],
      ['What if my order has already shipped?', 'Once your order has shipped, we’re unable to cancel it. However, you may still be eligible to initiate a return after delivery, depending on the item and return policy.'],
      ['Can I change my address or contact info after checkout?', 'Please contact us as soon as possible. If your order hasn’t shipped, we’ll do our best to update it. Once the order has been processed or shipped, changes may not be possible.'],
    ],
  },
  {
    title: 'WARRANTY & SUPPORT',
    questions: [
      ['What does the CrazyCart warranty cover?', 'The 1-Year Limited Warranty covers manufacturer defects on non-wear parts from the date of delivery. Replacement or repair is at CrazyCart’s discretion.'],
      ['How do I file a warranty claim?', 'Message us through our Contact page with your order number, photos or videos, and a brief description of the issue and troubleshooting already attempted. Our team will reply within 2 business days.'],
      ['Are replacement parts covered under warranty?', 'Replacement parts may be covered if the issue is a manufacturer defect on a non-wear part within the warranty period. Consumables like tires, tubes, brake pads, and grips are not covered.'],
      ['What’s considered a wear part vs. non-wear part?', 'Wear parts naturally degrade with use, such as wheels, bearings, tires, chains, and brake pads. Structural or electronic parts such as frames, motors, and controllers are typically non-wear parts.'],
    ],
  },
  {
    title: 'PRODUCT & USAGE',
    questions: [
      ['Are CrazyCart Drift Carts suitable for adults?', 'Yes. Our drift carts are built to support adult riders, with strong steel frames, high-torque motors, and weight capacities that cater to grown-ups. Check each product page for precise sizing and weight limits.'],
      ['What’s the difference between Crazy Cart XL, Shift, and Sport models?', 'The XL is a full-size, 36V steel-frame cart for riders 16 and up. The Shift is a compact cart with low- and high-speed settings, while the Sport pairs a steel frame and 24V system with a rider-controlled drift bar.'],
      ['What terrain are they best suited for?', 'Our drift carts perform best on smooth, hard surfaces like asphalt, concrete, or paved indoor floors. Rough gravel, thick grass, or heavy mud may reduce performance or cause control issues.'],
      ['Do I need protective gear?', 'Yes — we strongly recommend using a helmet, knee pads, and elbow pads when riding.'],
      ['How long does the battery last per charge?', 'Our drift carts deliver approximately 45–60 minutes of ride time on a full charge. Actual duration may vary by rider weight, terrain, and usage.'],
    ],
  },
  {
    title: 'PARTS & ACCESSORIES',
    questions: [
      ['Do you sell replacement parts?', 'Yes — we offer a range of replacement parts for our drift carts. For availability and ordering details, visit our Parts page or contact support.'],
      ['Which parts are currently in stock?', 'Check our Parts page for current inventory.'],
      ['Are CrazyCart parts compatible with other drift carts?', 'CrazyCart parts are specifically designed for our models and may not be fully compatible with other brands. Contact support for compatibility guidance.'],
      ['Are parts covered by warranty or sold separately?', 'Replacement parts are sold separately and are not covered under the standard warranty unless installed by CrazyCart or proven defective at delivery.'],
    ],
  },
  {
    title: 'PAYMENTS & FINANCING',
    questions: [
      ['What payment methods do you accept?', 'We accept major credit and debit cards, along with trusted digital payment options such as Apple Pay and Google Pay where available.'],
      ['Do you offer financing or installments?', 'Yes, installment payment options are available through Shop Pay Installments where eligible.'],
      ['Are payments secure?', 'All payments are processed through Shopify’s secure checkout system, which uses industry-standard encryption.'],
    ],
  },
  {
    title: 'WHOLESALE & PARTNERSHIPS',
    questions: [
      ['Do you offer wholesale pricing?', 'Yes! We welcome wholesale partnerships and bulk orders. Visit our Wholesale Inquiries page to get in touch.'],
      ['How can I become a CrazyCart distributor or reseller?', 'Email our wholesale team with your business details, target region, estimated order volumes, and resale plan.'],
      ['Is there a minimum order quantity for wholesale?', 'We typically require a minimum order quantity (MOQ) of 10 units for wholesale partnerships.'],
    ],
  },
  {
    title: 'GENERAL POLICIES',
    questions: [
      ['Do you charge sales tax?', 'Sales tax is applied where required by law and is calculated at checkout based on your shipping address.'],
      ['What is your cancellation policy?', 'Orders can be canceled within 24 hours of placement. Full details are available on our Shipping & Returns page.'],
      ['How do I contact customer support?', 'Use the Contact page on our website. We typically respond within 1–2 business days.'],
    ],
  },
  {
    title: 'SAFETY & RESPONSIBILITY',
    questions: [
      ['Are CrazyCart Drift Carts safe for children?', 'Children should only use drift carts under close adult supervision and must wear appropriate protective gear. Always follow product safety guidelines, age and weight limits, and ride in a controlled area.'],
      ['What safety gear do you recommend?', 'We recommend a certified helmet, knee and elbow pads, wrist guards or gloves, and closed-toe shoes.'],
      ['Can these carts be used on public roads?', 'No — these carts are designed for use on private property only. They are not street-legal and must not be operated on public roads, highways, sidewalks, or other public thoroughfares.'],
      ['What precautions should I take before riding?', 'Inspect for loose bolts, tire wear, or electrical issues. Wear appropriate safety gear and choose a smooth, closed-off riding area free from traffic or hazards.'],
    ],
  },
]

const money = (amount) =>
  `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD`

function Icon({ name, size = 22 }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'menu') {
    return (
      <svg {...shared}>
        <path d="M3 6h18M3 12h18M3 18h18" />
      </svg>
    )
  }
  if (name === 'search') {
    return (
      <svg {...shared}>
        <circle cx="10.8" cy="10.8" r="7.2" />
        <path d="m16 16 5 5" />
      </svg>
    )
  }
  if (name === 'bag') {
    return (
      <svg {...shared}>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </svg>
    )
  }
  if (name === 'user') {
    return (
      <svg {...shared}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </svg>
    )
  }
  if (name === 'arrow') {
    return (
      <svg {...shared}>
        <path d="M4 12h15M13 5l7 7-7 7" />
      </svg>
    )
  }
  if (name === 'plus') {
    return (
      <svg {...shared}>
        <path d="M12 5v14M5 12h14" />
      </svg>
    )
  }
  if (name === 'minus') {
    return (
      <svg {...shared}>
        <path d="M5 12h14" />
      </svg>
    )
  }
  if (name === 'close') {
    return (
      <svg {...shared}>
        <path d="m6 6 12 12M18 6 6 18" />
      </svg>
    )
  }
  if (name === 'chevron') {
    return (
      <svg {...shared}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    )
  }
  return (
    <svg {...shared}>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </svg>
  )
}

function ProductCard({ product }) {
  const unavailable = product.isPart && !product.available
  return (
    <article className="product-card">
      <a className="product-card__image" href={`/products/${product.slug}`}>
        <img src={product.images?.[0] || product.image} alt={product.name} />
        <span className={`product-availability${unavailable ? ' product-availability--unavailable' : ''}`}>
          {product.isPart ? (product.available ? 'Available' : 'Sold out') : 'Available'}
        </span>
      </a>
      <div className="product-card__details">
        <h3>
          <a href={`/products/${product.slug}`}>{product.name}</a>
        </h3>
        <p className="price">
          {product.compareAt && (
            <span className="price__compare">{money(product.compareAt)}</span>
          )}
          <span>{money(product.price)}</span>
        </p>
      </div>
    </article>
  )
}

const navigationGroups = [
  {
    label: 'Support',
    links: [
      { label: 'Shipping & Returns', href: '/pages/shipping-returns' },
      { label: 'Warranty', href: '/pages/warranty' },
      { label: 'FAQ', href: '/pages/faq' },
      { label: 'Contact', href: '/pages/contact' },
      { label: 'Chat with an agent', href: '/pages/chat' },
    ],
  },
]

function Header({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openNavGroup, setOpenNavGroup] = useState(null)

  return (
    <>
      <p className="announcement">
        WE OFFER WHOLESALE - Visit our{' '}
        <a href="/pages/wholesale">Wholesale page</a> to learn more
      </p>
      <header className="site-header">
        <button
          className="header-icon header-menu"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/pages/shop">Shop</a>
          <a href="/collections/parts">Parts</a>
          {navigationGroups.map((group) => (
            <details
              className="header-nav__group"
              key={group.label}
              open={openNavGroup === group.label}
            >
              <summary
                onClick={(event) => {
                  event.preventDefault()
                  setOpenNavGroup(openNavGroup === group.label ? null : group.label)
                }}
              >
                {group.label}
                <Icon name="chevron" size={12} />
              </summary>
              <div className="header-nav__submenu">
                {group.links.map((link) => (
                  <a href={link.href} key={link.href}>{link.label}</a>
                ))}
              </div>
            </details>
          ))}
          <a href="/pages/wholesale">Wholesale</a>
        </nav>
        <a className="brand" href="/" aria-label="CrazyCart home">
          <img src="/logo.jpeg" alt="CrazyCart" />
        </a>
        <div className="header-actions">
          <button
            className="header-icon"
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Icon name="search" size={25} />
          </button>
          <a className="header-icon" href="/account" aria-label="Your account" title="Your account">
            <Icon name="user" size={23} />
          </a>
          <a className="header-cart" href="/cart" aria-label={`Cart, ${cartCount} items`}>
            <span className="header-icon">
              <Icon name="bag" size={25} />
            </span>
            <span className="header-cart__label">Cart</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </a>
        </div>
      </header>
      {menuOpen && (
        <div className="drawer-backdrop" onClick={() => setMenuOpen(false)}>
          <nav
            className="menu-drawer"
            aria-label="Main navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <a href="/">Home</a>
            <a href="/pages/shop">Shop</a>
            <a href="/collections/parts">Parts</a>
            {navigationGroups.map((group) => (
              <details className="drawer-group" key={group.label}>
                <summary>
                  {group.label}
                  <Icon name="arrow" size={16} />
                </summary>
                <div className="drawer-group__links">
                  {group.links.map((link) => (
                    <a href={link.href} key={link.href}>{link.label}</a>
                  ))}
                </div>
              </details>
            ))}
            <a href="/pages/wholesale">Wholesale</a>
          </nav>
        </div>
      )}
      {searchOpen && (
        <div className="search-panel">
          <form action="/search">
            <label htmlFor="site-search">Search CrazyCart</label>
            <div className="search-field">
              <input id="site-search" name="q" autoFocus placeholder="Search carts" />
              <button type="submit" aria-label="Submit search">
                <Icon name="search" size={20} />
              </button>
            </div>
          </form>
          <button
            className="search-close"
            type="button"
            onClick={() => setSearchOpen(false)}
          >
            Close
          </button>
        </div>
      )}
    </>
  )
}

const footerSocialLinks = [
  { label: 'Instagram' },
  { label: 'YouTube' },
  { label: 'TikTok', href: tiktokProfileUrl },
]

const footerPaymentIcons = [
  { label: 'Amazon', id: 'amazon' },
  { label: 'American Express', id: 'american_express' },
  { label: 'Apple Pay', id: 'apple_pay' },
  { label: 'Bancontact', id: 'bancontact' },
  { label: 'Bizum', id: 'bizum' },
  { label: 'Diners Club', id: 'diners_club' },
  { label: 'Discover', id: 'discover' },
  { label: 'Google Pay', id: 'google_pay' },
  { label: 'Mastercard', id: 'master' },
  { label: 'PayPal', id: 'paypal' },
  { label: 'Satispay', id: 'satispay' },
  { label: 'Shop Pay', id: 'shopify_pay' },
  { label: 'Visa', id: 'visa' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/search">Search</a>
          <a href="/pages/shop">Shop</a>
          <a href="/collections/parts">Parts</a>
          <a href="/pages/wholesale">Wholesale</a>
        </nav>
        <address className="footer-contact">
          <span>2051 W 3rd St, Cleveland, OH 44113</span>
          <a href="mailto:crazycartus@gmail.com">crazycartus@gmail.com</a>
        </address>
        <div className="footer-social" aria-label="Social media">
          {footerSocialLinks.map((social) => {
            const icon = (
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <use href={`/footer-icons.svg#social-${social.label.toLowerCase()}`} />
              </svg>
            )
            return social.href
              ? <a href={social.href} aria-label={social.label} key={social.label}>{icon}</a>
              : <span aria-label={social.label} key={social.label}>{icon}</span>
          })}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom__main">
          <div className="footer-locale">
            <h2>Country/region</h2>
            <button type="button">United States | USD $ <Icon name="chevron" size={16} /></button>
          </div>
          <div className="footer-payments">
            <span>Payment methods</span>
            <ul className="footer-payment-list" aria-label="Accepted payment methods">
              {footerPaymentIcons.map((payment) => (
                <li key={payment.id}>
                  <svg viewBox="0 0 38 24" role="img" aria-label={payment.label}>
                    <use href={`/footer-icons.svg#payment-${payment.id}`} />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom__legal">
          <span>© 2026, <a href="/">CrazyCart</a></span>
          <span aria-hidden="true">·</span>
          <a href="/policies/privacy-policy">Policy</a>
          <span aria-hidden="true">·</span>
          <a href="/policies/terms-and-conditions">Terms and Conditions</a>
        </div>
      </div>
    </footer>
  )
}

function ShopCategoryGrid({ categories = shopCategories }) {
  return (
    <div className="shop-category-grid">
      {categories.map((category) => (
        <a className="shop-category-card" href={category.href} key={category.slug}>
          <img src={category.image} alt={category.title} />
          <div>
            <h2>{category.title}</h2>
            <p>{category.description}</p>
            <span>Shop collection <Icon name="arrow" size={18} /></span>
          </div>
        </a>
      ))}
    </div>
  )
}

function HomePage() {
  return (
    <main id="MainContent">
      <section className="hero">
        <img
          className="hero__image"
          src={heroImage}
          alt="A rider enjoying a CrazyCart at an indoor track."
        />
        <div className="hero__content">
          <h1>Boosted 36V performance. Tuned for fun.</h1>
          <a className="button button--light" href="/pages/shop">SHOP NOW</a>
        </div>
      </section>

      <section className="features section-dark">
        <div className="section-heading">
          <p className="eyebrow">Engineered to Perform</p>
          <h2>Why Choose CrazyCart?</h2>
          <p>
            Precision-built for adrenaline. Every CrazyCart Drift Cart delivers raw
            power, responsive control, and the confidence to push your limits.
          </p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature" key={feature.title}>
              <img src={feature.image} alt={feature.title} />
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="benefits" aria-label="Shopping benefits">
        <article>
          <span className="benefit-icon"><Icon name="arrow" /></span>
          <div><h3>Free Shipping on 2+ Carts</h3><p>Free sea freight delivery when you order two or more carts.</p></div>
        </article>
        <article>
          <span className="benefit-icon"><Icon name="bag" /></span>
          <div><h3>Secure Checkout</h3><p>Encrypted payments via Shopify/PayPal/Apple Pay.</p></div>
        </article>
        <article>
          <span className="benefit-icon"><Icon name="star" /></span>
          <div><h3>1-Year Limited Warranty</h3><p>Manufacturer defects on non-wear parts. Claims handled by CrazyCart.</p></div>
        </article>
      </section>

      <section className="how-to-order section-pad" aria-labelledby="how-to-order-title">
        <div className="section-heading">
          <p className="eyebrow">Simple shopping</p>
          <h2 id="how-to-order-title">How to order</h2>
          <p>Getting your CrazyCart is easy—just follow these three steps.</p>
        </div>
        <ol className="how-to-order__steps">
          <li>
            <span className="how-to-order__number">01</span>
            <h3>Choose your ride</h3>
            <p>Browse our carts and parts, then add your picks to the cart.</p>
          </li>
          <li>
            <span className="how-to-order__number">02</span>
            <h3>Enter your details</h3>
            <p>Share your delivery information and choose a payment option and method.</p>
          </li>
          <li>
            <span className="how-to-order__number">03</span>
            <h3>Confirm your order</h3>
            <p>Submit your order. Our agent will contact you to arrange payment.</p>
          </li>
        </ol>
        <div className="how-to-order__action">
          <a className="button button--dark" href="/pages/shop">Shop now</a>
        </div>
      </section>

      <section className="featured section-pad">
        <div className="section-title-row">
          <h2>Featured products</h2>
          <a className="text-link" href="/pages/shop">View all <Icon name="arrow" size={18} /></a>
        </div>
        <div className="product-grid product-grid--four">
          {products.slice(0, 4).map((product) => <ProductCard product={product} key={product.slug} />)}
        </div>
      </section>

      <section className="shop-categories section-pad">
        <div className="section-heading"><p className="eyebrow">Made for your ride</p><h2>Shop all cart collections</h2></div>
        <ShopCategoryGrid />
      </section>

      <section className="brand-note">
        <p><strong>CrazyCart was built for one thing: pure fun.</strong> Our carts are designed for balance, control, and the simple thrill of the ride.</p>
      </section>

      <section className="action-video section-dark">
        <div className="section-heading"><p className="eyebrow">Power meets precision</p><h2>See CrazyCart in Action</h2></div>
        <div className="video-gallery">
          {actionVideos.map((video, index) => (
            <video
              key={video}
              aria-label={`CrazyCart ride video ${index + 1}`}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              src={video}
            />
          ))}
        </div>
      </section>

      <section className="reviews section-pad">
        <div className="section-heading">
          <p className="eyebrow">Real riders. Real fun.</p>
          <h2>What our customers say</h2>
          <p>Early feedback from our growing community of riders</p>
        </div>
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <p>{review.text}</p>
              <div className="review-author"><span>{review.name.charAt(0).toUpperCase()}</span>{review.name}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="social-section">
        <div className="section-heading">
          <h2>#CrazyCart</h2>
          <p>Follow us on TikTok for the latest updates</p>
        </div>
        <div className="social-grid">
          {imageGallery.map((image, index) => (
            <a href={tiktokProfileUrl} target="_blank" rel="noreferrer" key={image}>
              <img src={image} alt={`CrazyCart rider photo ${index + 1}`} />
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

function ShopPage() {
  return (
    <main id="MainContent" className="shop-page">
      <div className="collection-heading">
        <p className="eyebrow">CrazyCart performance</p>
        <h1>Shop Crazy Carts</h1>
        <p>Explore the full collection, from Crazy Cart XL and Shift models to custom and performance-tuned builds.</p>
      </div>
      <ShopCategoryGrid />
    </main>
  )
}

function CustomizationPage() {
  const [selectedCartSlugs, setSelectedCartSlugs] = useState([])
  const [step, setStep] = useState(1)
  const [designFile, setDesignFile] = useState(null)
  const [description, setDescription] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [customizationError, setCustomizationError] = useState('')
  const [addingCustomization, setAddingCustomization] = useState(false)
  const [user, setUser] = useState(null)
  const [checkingAccount, setCheckingAccount] = useState(true)
  const [accountError, setAccountError] = useState('')
  const stepHeadingRef = useRef(null)

  useEffect(() => {
    let active = true
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then(async (response) => {
        const result = await response.json()
        if (response.status === 401) return
        if (!response.ok) throw new Error(result.error || 'Could not check your account.')
        if (active) setUser(result.user)
      })
      .catch((error) => {
        if (active) setAccountError(error.message)
      })
      .finally(() => {
        if (active) setCheckingAccount(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    stepHeadingRef.current?.focus()
  }, [step])

  function toggleCart(slug) {
    setSelectedCartSlugs((selected) => selected.includes(slug)
      ? selected.filter((selectedSlug) => selectedSlug !== slug)
      : [...selected, slug])
    setCustomizationError('')
  }

  function continueToDesign() {
    if (!selectedCartSlugs.length) {
      setCustomizationError('Select at least one cart to customize.')
      return
    }
    setCustomizationError('')
    setStep(2)
  }

  function continueToPayment(event) {
    event.preventDefault()
    setCustomizationError('')
    if (!designFile || !['image/jpeg', 'image/png', 'image/webp'].includes(designFile.type) || designFile.size > 2 * 1024 * 1024) {
      setCustomizationError('Choose a JPEG, PNG, or WebP image no larger than 2 MB.')
      return
    }
    if (!description.trim()) {
      setCustomizationError('Describe the design you want.')
      return
    }
    setStep(3)
  }

  async function addCustomizationToCart(event) {
    event.preventDefault()
    setCustomizationError('')
    if (!user || checkingAccount) {
      setCustomizationError('Sign in before requesting a customization.')
      return
    }
    if (!paymentMethod) {
      setCustomizationError('Choose a payment method.')
      return
    }

    setAddingCustomization(true)
    try {
      const authResponse = await fetch('/api/auth/me', { credentials: 'same-origin' })
      const authResult = await authResponse.json()
      if (authResponse.status === 401) {
        setUser(null)
        setStep(1)
        throw new Error('Your session ended. Sign in to continue your customization request.')
      }
      if (!authResponse.ok) throw new Error(authResult.error || 'Could not verify your account.')
      setUser(authResult.user)

      const designImage = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('The design image could not be read.'))
        reader.readAsDataURL(designFile)
      })
      const previousCart = window.localStorage.getItem('ruinax-cart')
      const previousCustomization = window.localStorage.getItem('crazycart-customization')
      const nextCart = readCartItems()
      for (const slug of selectedCartSlugs) {
        const product = products.find((entry) => entry.slug === slug)
        if (!product) throw new Error('A selected cart is no longer available.')
        const existing = nextCart.find((item) => item.slug === slug)
        if (existing) existing.quantity += 1
        else nextCart.push({ slug, quantity: 1 })
      }
      try {
        window.localStorage.setItem('ruinax-cart', JSON.stringify(nextCart))
        window.localStorage.setItem('crazycart-customization', JSON.stringify({
          cartSlugs: selectedCartSlugs,
          description: description.trim(),
          designImage,
          paymentMethod,
        }))
      } catch (error) {
        if (previousCart === null) window.localStorage.removeItem('ruinax-cart')
        else window.localStorage.setItem('ruinax-cart', previousCart)
        if (previousCustomization === null) window.localStorage.removeItem('crazycart-customization')
        else window.localStorage.setItem('crazycart-customization', previousCustomization)
        throw error
      }
      window.location.assign('/cart')
    } catch (error) {
      setCustomizationError(error.message || 'The customization could not be added to your cart.')
    } finally {
      setAddingCustomization(false)
    }
  }

  return (
    <main id="MainContent" className="customization-page">
      <section className="customization-request" aria-labelledby="customization-heading">
        <div className="section-heading">
          <p className="eyebrow">Make it yours</p>
          <h1 id="customization-heading">Request a customization</h1>
          <p>Choose your carts, share your design, and select how you want an agent to arrange payment.</p>
        </div>
        <p className="customization-price-note">Customization is $500 per cart, in addition to the price of each cart. Your total is shown in the cart before you continue to checkout.</p>
        {checkingAccount && <p className="checkout-loading">Checking sign-in status…</p>}
        {!checkingAccount && !user && (
          <section className="customization-login-notice">
            <h2>{accountError ? 'Sign-in check failed' : 'Sign in to request customization'}</h2>
            {accountError
              ? <p className="checkout-message checkout-message--error" role="alert">{accountError}</p>
              : <p>You can view the available carts, but you must be signed in to continue.</p>}
            <a className="button button--dark" href="/account">Sign in or create an account</a>
          </section>
        )}
        <ol className="checkout-progress" aria-label="Customization request progress">
          {['Choose carts', 'Upload design', 'Payment method'].map((label, index) => {
            const currentStep = index + 1
            const status = currentStep === step ? 'is-current' : currentStep < step ? 'is-complete' : ''
            return (
              <li className={status} aria-current={currentStep === step ? 'step' : undefined} key={label}>
                <span>{currentStep}</span>{label}
              </li>
            )
          })}
        </ol>
        <form
          className="customization-form"
          onSubmit={step === 2 ? continueToPayment : addCustomizationToCart}
        >
          <section className="checkout-step" aria-labelledby="customization-step-heading">
            <h2 id="customization-step-heading" ref={stepHeadingRef} tabIndex="-1">
              {step === 1 ? 'Choose your carts' : step === 2 ? 'Upload and describe your design' : 'Choose a payment method'}
            </h2>
            {step === 1 && (
              <>
                <fieldset className="customization-cart-list">
                  <legend>Choose available carts (select more than one if you like)</legend>
                  {products.map((product) => (
                    <label className={`customization-cart-option${selectedCartSlugs.includes(product.slug) ? ' is-selected' : ''}`} key={product.slug}>
                      <input type="checkbox" checked={selectedCartSlugs.includes(product.slug)} onChange={() => toggleCart(product.slug)} />
                      <img src={product.images?.[0] || product.image} alt="" loading="lazy" />
                      <span><strong>{product.name}</strong><small>{money(product.price)}</small></span>
                    </label>
                  ))}
                </fieldset>
                <p className="customization-estimate">
                  {selectedCartSlugs.length
                    ? `${selectedCartSlugs.length} customization ${selectedCartSlugs.length === 1 ? 'service' : 'services'}: ${money(selectedCartSlugs.length * 500)}`
                    : 'Select a cart to see your customization price.'}
                </p>
              </>
            )}
            {step === 2 && (
              <>
                <label className="customization-field">Upload your design image
                  <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => {
                    setDesignFile(event.target.files?.[0] || null)
                    setCustomizationError('')
                  }} required />
                  <small>JPEG, PNG, or WebP, up to 2 MB.</small>
                </label>
                <label className="customization-field">Describe the design you want
                  <textarea rows="5" maxLength={2000} value={description} onChange={(event) => {
                    setDescription(event.target.value)
                    setCustomizationError('')
                  }} required />
                </label>
              </>
            )}
            {step === 3 && (
              <>
                <p className="checkout-intro">Select how you would like an agent to arrange payment. You will confirm delivery details and payment plan in your cart.</p>
                <p className="customization-estimate">
                  {selectedCartSlugs.length} customization {selectedCartSlugs.length === 1 ? 'service' : 'services'}: {money(selectedCartSlugs.length * 500)}
                </p>
                <fieldset className="checkout-choice checkout-payment-choice">
                  <legend>Payment method</legend>
                  <div className="payment-methods">
                    {paymentMethods.map((method) => (
                      <label className={`payment-method${paymentMethod === method.id ? ' is-selected' : ''}`} key={method.id}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          required
                          checked={paymentMethod === method.id}
                          onChange={() => {
                            setPaymentMethod(method.id)
                            setCustomizationError('')
                          }}
                        />
                        <PaymentBrand method={method.id} />
                      </label>
                    ))}
                  </div>
                </fieldset>
              </>
            )}
            {customizationError && <p className="checkout-message checkout-message--error" role="alert">{customizationError}</p>}
            <div className="checkout-actions">
              {step > 1 && (
                <button className="button button--light checkout-back" type="button" onClick={() => setStep((currentStep) => currentStep - 1)}>
                  Back
                </button>
              )}
              {step === 1 && selectedCartSlugs.length > 0 && user && (
                <button className="button button--dark checkout-next" type="button" onClick={continueToDesign} disabled={checkingAccount}>
                  Next
                </button>
              )}
              {step === 2 && user && (
                <button className="button button--dark checkout-next" type="submit" disabled={checkingAccount}>
                  Next
                </button>
              )}
              {step === 3 && user && (
                <button className="button button--dark checkout-next" type="submit" disabled={addingCustomization || checkingAccount || !paymentMethod}>
                  {addingCustomization ? 'Adding…' : 'Add to cart and continue'}
                </button>
              )}
            </div>
          </section>
        </form>
      </section>
    </main>
  )
}

function CollectionPage({ slug }) {
  const [sort, setSort] = useState('featured')
  const collection = slug === 'parts'
    ? {
      title: 'Replacement Parts',
      description: 'Keep your CrazyCart drift cart running at peak performance with genuine replacement parts.',
      items: parts,
    }
    : shopCategories.find((category) => category.slug === slug) || {
      title: 'Collection not found',
      description: 'This collection is unavailable.',
      items: [],
    }
  const items = collection.items || products.filter((product) => product.category === slug)
  const sortedItems = [...items]
  if (sort === 'price-ascending') sortedItems.sort((a, b) => a.price - b.price)
  if (sort === 'price-descending') sortedItems.sort((a, b) => b.price - a.price)

  return (
    <main id="MainContent" className="collection-page">
      {slug === 'customized-crazy-carts' && (
        <section className="collection-customization-cta" aria-label="Request a custom cart">
          <div>
            <p className="eyebrow">Make it yours</p>
            <h2>Want a custom design?</h2>
            <p>Tell us what you have in mind and choose the cart you want customized.</p>
          </div>
          <a className="button button--dark" href="/pages/customization">Request customization</a>
        </section>
      )}
      <div className="collection-heading">
        <p className="eyebrow">CrazyCart performance</p>
        <h1>{collection.title}</h1>
        <p>{collection.description}</p>
      </div>
      <div className="collection-toolbar">
        <span>{items.length} products</span>
        <label>Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-ascending">Price, low to high</option>
            <option value="price-descending">Price, high to low</option>
          </select>
        </label>
      </div>
      <div className="product-grid collection-grid">
        {sortedItems.map((product) => <ProductCard product={product} key={product.slug} />)}
      </div>
    </main>
  )
}

function ProductPage({ product, onAddToCart }) {
  const [selectedImage, setSelectedImage] = useState(product.images[0])
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const category = shopCategories.find((item) => item.slug === product.category)
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 4)

  return (
    <main id="MainContent" className="product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><a href={category?.href || '/collections/parts'}>{category?.title || 'Replacement Parts'}</a><span>/</span><span>{product.name}</span>
      </nav>
      <div className="product-layout">
        <div className="product-gallery">
          <div className="product-gallery__main"><img src={selectedImage} alt={product.name} /></div>
          {product.images.length > 1 && (
            <div className="product-gallery__thumbnails" aria-label="Product images">
              {product.images.map((image, index) => (
                <button
                  className={selectedImage === image ? 'is-selected' : ''}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View image ${index + 1} of ${product.name}`}
                  aria-pressed={selectedImage === image}
                  key={image}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="product-info">
          <p className="eyebrow">{product.family}</p>
          <h1>{product.name}</h1>
          <div className="product-price">
            <span>{money(product.price)}</span>
            <span className="product-availability">Available</span>
          </div>
          <div className="quantity">
            <span>Quantity</span>
            <div>
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => {
                  setQuantity((value) => value - 1)
                  setAddedToCart(false)
                }}
              >
                <Icon name="minus" size={16} />
              </button>
              <output aria-label={`Quantity: ${quantity}`}>{quantity}</output>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => {
                  setQuantity((value) => value + 1)
                  setAddedToCart(false)
                }}
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>
          <button
            className="button button--dark add-to-cart"
            type="button"
            onClick={() => {
              onAddToCart(product, quantity)
              setAddedToCart(true)
            }}
          >
            Add to cart
          </button>
          {addedToCart && <p className="add-to-cart-status" role="status">Added to cart</p>}
          <div className="product-description">
            <p>{product.description}</p>
            <ul>{product.details.map(([label, value]) => <li key={label}><strong>{label}:</strong> {value}</li>)}</ul>
          </div>
        </div>
      </div>
      {relatedProducts.length > 0 && (
        <section className="related-products section-pad">
          <div className="section-title-row">
            <h2>You may also like</h2>
            <a href={category.href} className="text-link">View all <Icon name="arrow" size={18} /></a>
          </div>
          <div className="product-grid product-grid--four">{relatedProducts.map((item) => <ProductCard product={item} key={item.slug} />)}</div>
        </section>
      )}
    </main>
  )
}

function PartPage({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  return (
    <main id="MainContent" className="product-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><a href="/collections/parts">Replacement Parts</a><span>/</span><span>{product.name}</span>
      </nav>
      <div className="product-layout">
        <div className="product-gallery">
          <div className="product-gallery__main"><img src={product.image} alt={product.name} /></div>
        </div>
        <div className="product-info">
          <p className="eyebrow">CrazyCart replacement part</p>
          <h1>{product.name}</h1>
          <div className="product-price">
            <span>{money(product.price)}</span>
            <span className={`product-availability${product.available ? '' : ' product-availability--unavailable'}`}>
              {product.available ? 'Available' : 'Sold out'}
            </span>
          </div>
          <div className="quantity">
            <span>Quantity</span>
            <div>
              <button type="button" aria-label="Decrease quantity" disabled={!product.available || quantity <= 1} onClick={() => {
                setQuantity((value) => value - 1)
                setAddedToCart(false)
              }}>−</button>
              <output aria-label={`Quantity: ${quantity}`}>{quantity}</output>
              <button type="button" aria-label="Increase quantity" disabled={!product.available} onClick={() => {
                setQuantity((value) => value + 1)
                setAddedToCart(false)
              }}>+</button>
            </div>
          </div>
          {product.available ? (
            <>
              <button className="button button--dark add-to-cart" type="button" onClick={() => {
                onAddToCart(product, quantity)
                setAddedToCart(true)
              }}>
                Add to cart
              </button>
              {addedToCart && <p className="add-to-cart-status" role="status">Added to cart</p>}
            </>
          ) : (
            <button className="button button--soldout" type="button" disabled>Sold out</button>
          )}
          <div className="product-description">
            <p>{product.slug === 'crazy-cart-helmet'
              ? 'Protective helmet for CrazyCart riders.'
              : 'Replacement part designed to restore reliable function to your CrazyCart drift cart.'}</p>
            <ul><li><strong>{product.slug === 'crazy-cart-helmet' ? 'Rider fit' : 'Fitment'}:</strong> {product.fitment}</li></ul>
            <p>Check compatibility before ordering.</p>
            <p>Need help finding the right part? <a href="/pages/contact">Contact CrazyCart.</a></p>
          </div>
        </div>
      </div>
    </main>
  )
}

const paymentMethods = [
  { id: 'apple_pay', label: 'Apple Pay' },
  { id: 'bitcoin', label: 'Bitcoin' },
  { id: 'chime', label: 'Chime' },
]

function PaymentBrand({ method }) {
  if (method === 'bitcoin') {
    return <span className="payment-brand payment-brand--bitcoin"><span aria-hidden="true">₿</span>Bitcoin</span>
  }
  if (method === 'chime') {
    return <span className="payment-brand payment-brand--chime">chime</span>
  }
  return (
    <span className="payment-brand payment-brand--apple">
      <svg viewBox="0 0 165.521 105.965" role="img" aria-label="Apple Pay">
        <use href="/footer-icons.svg#payment-apple_pay" />
      </svg>
    </span>
  )
}

function CartPage({ cartItems, onUpdateQuantity, onClearCart }) {
  const [customization, setCustomization] = useState(readCustomizationRequest)
  const cartProducts = cartItems.map((item) => {
    const product = allProducts.find((entry) => entry.slug === item.slug)
    if (!product) throw new Error(`Cart product not found: ${item.slug}`)
    return { product, quantity: item.quantity }
  })
  const subtotalCents = cartProducts.reduce(
    (total, { product, quantity }) => total + Math.round(product.price * 100) * quantity,
    0,
  )
  const customizationFeeCents = (customization?.cartSlugs.length || 0) * 50000
  const orderSubtotalCents = subtotalCents + customizationFeeCents
  const reserveCents = Math.round(orderSubtotalCents / 2)
  const [user, setUser] = useState(null)
  const [checkingAccount, setCheckingAccount] = useState(true)
  const [accountError, setAccountError] = useState('')
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    region: '',
    postalCode: '',
    country: 'United States',
  })
  const [paymentPlan, setPaymentPlan] = useState('')
  const [paymentMethod, setPaymentMethod] = useState(() => {
    const savedMethod = readCustomizationRequest()?.paymentMethod
    return paymentMethods.some((method) => method.id === savedMethod) ? savedMethod : ''
  })
  const [checkoutStep, setCheckoutStep] = useState(1)
  const [requestId, setRequestId] = useState(() => window.crypto.randomUUID())
  const [submitting, setSubmitting] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [confirmation, setConfirmation] = useState(null)
  const stepHeadingRef = useRef(null)

  useEffect(() => {
    let active = true
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then(async (response) => {
        const result = await response.json()
        if (response.status === 401) return
        if (!response.ok) throw new Error(result.error || 'Could not check your account.')
        if (active) {
          setUser(result.user)
          setCustomer((current) => ({
            ...current,
            name: current.name || result.user.name,
          }))
        }
      })
      .catch((error) => {
        if (active) setAccountError(error.message)
      })
      .finally(() => {
        if (active) setCheckingAccount(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    stepHeadingRef.current?.focus()
  }, [checkoutStep])

  const startNewOrderRequest = () => setRequestId(window.crypto.randomUUID())

  const handleCustomerChange = (event) => {
    setCustomer((current) => ({ ...current, [event.target.name]: event.target.value }))
    startNewOrderRequest()
    setOrderError('')
  }

  const removeCustomization = () => {
    window.localStorage.removeItem('crazycart-customization')
    setCustomization(null)
    setPaymentMethod('')
    startNewOrderRequest()
    setOrderError('')
  }

  const handleQuantityChange = (slug, quantity) => {
    onUpdateQuantity(slug, quantity)
    startNewOrderRequest()
    setOrderError('')
  }

  async function handleOrderSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setOrderError('')

    const order = {
      requestId,
      customer,
      items: cartItems.map(({ slug, quantity }) => ({ slug, quantity })),
      ...(customization ? { customization } : {}),
      paymentPlan,
      paymentMethod,
    }

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your order could not be submitted.')
      if (!result.confirmed) throw new Error(result.message || 'Your order is still processing.')
      setConfirmation(result)
      onClearCart()
    } catch (error) {
      setOrderError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  function handleCheckoutSubmit(event) {
    if (checkoutStep === 3) {
      handleOrderSubmit(event)
      return
    }
    event.preventDefault()
    setCheckoutStep((step) => step + 1)
  }

  return (
    <main id="MainContent" className="cart-page">
      <div className="cart-heading"><h1>Your cart</h1><a href="/pages/shop">Continue shopping</a></div>
      {confirmation ? (
        <section className="order-confirmed" role="status">
          <span className="order-confirmed__check" aria-hidden="true">✓</span>
          <h2>Order confirmed</h2>
          <p>Thank you. An agent will contact you for payment.</p>
          <a className="button button--dark" href="/pages/shop">Continue shopping</a>
        </section>
      ) : cartProducts.length > 0 ? (
        <>
          <div className="cart-items">
            {cartProducts.map(({ product, quantity }) => {
              const isCustomizationCart = customization?.cartSlugs.includes(product.slug)
              return (
                <article className="cart-item" key={product.slug}>
                  <img src={product.images?.[0] || product.image} alt={product.name} />
                  <div className="cart-item__details">
                    <h2>{product.name}</h2>
                    <p>{money(product.price)}</p>
                    <div className="cart-item__controls">
                      <div className="quantity-stepper">
                        <button type="button" aria-label={`Remove one ${product.name}`} disabled={isCustomizationCart && quantity <= 1} onClick={() => handleQuantityChange(product.slug, quantity - 1)}>
                          <Icon name="minus" size={15} />
                        </button>
                        <output aria-label={`Quantity: ${quantity}`}>{quantity}</output>
                        <button type="button" aria-label={`Add one ${product.name}`} disabled={quantity >= 99} onClick={() => handleQuantityChange(product.slug, quantity + 1)}>
                          <Icon name="plus" size={15} />
                        </button>
                      </div>
                      <button className="cart-item__remove" type="button" disabled={isCustomizationCart} onClick={() => handleQuantityChange(product.slug, 0)}>Remove</button>
                    </div>
                  </div>
                  <strong className="cart-item__total">{money(product.price * quantity)}</strong>
                </article>
              )
            })}
          </div>
          {customization && (
            <section className="cart-customization">
              <div>
                <h2>Customization request</h2>
                <p>{customization.cartSlugs.map((slug) => allProducts.find((product) => product.slug === slug)?.name || slug).join(', ')}</p>
                <p>{customization.description}</p>
                <p>{customization.cartSlugs.length} × {money(500)} customization service</p>
              </div>
              <button className="cart-item__remove" type="button" onClick={removeCustomization}>Remove customization</button>
            </section>
          )}
          <div className="cart-total">
            <span>Cart subtotal</span>
            <strong>{money(subtotalCents / 100)}</strong>
            {customizationFeeCents > 0 && (
              <>
                <span>Customization ({customization?.cartSlugs.length} × $500)</span>
                <strong>{money(customizationFeeCents / 100)}</strong>
              </>
            )}
            <span className="cart-total__grand-label">Total before shipping and tax</span>
            <strong className="cart-total__grand">{money(orderSubtotalCents / 100)}</strong>
            <p>Shipping and any applicable taxes will be confirmed by your CrazyCart agent.</p>
          </div>
          {confirmation ? null : accountError && <p className="checkout-message checkout-message--error" role="alert">{accountError}</p>}
          {checkingAccount ? (
            <p className="checkout-loading">Checking sign-in status…</p>
          ) : user ? (
            <form className="checkout-form" onSubmit={handleCheckoutSubmit}>
              <ol className="checkout-progress" aria-label="Checkout progress">
                {['Delivery information', 'Payment option', 'Payment method'].map((label, index) => {
                  const step = index + 1
                  const status = step === checkoutStep ? 'is-current' : step < checkoutStep ? 'is-complete' : ''
                  return (
                    <li className={status} aria-current={step === checkoutStep ? 'step' : undefined} key={label}>
                      <span>{step}</span>{label}
                    </li>
                  )
                })}
              </ol>
              <section className="checkout-step" aria-labelledby="checkout-step-heading">
                <h2 id="checkout-step-heading" ref={stepHeadingRef} tabIndex="-1">
                  {checkoutStep === 1 ? 'Delivery information' : checkoutStep === 2 ? 'Choose a payment option' : 'Choose a payment method'}
                </h2>
                {checkoutStep === 1 && (
                  <>
                    <p className="checkout-intro">Enter your delivery details. Your account email will be used for order updates.</p>
                    <div className="checkout-fields">
                      <label>Full name<input name="name" autoComplete="name" maxLength={100} value={customer.name} onChange={handleCustomerChange} required /></label>
                      <label>Email<input type="email" value={user.email} autoComplete="email" readOnly /></label>
                      <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={25} value={customer.phone} onChange={handleCustomerChange} required /></label>
                      <label>Street address<input name="addressLine1" autoComplete="address-line1" maxLength={200} value={customer.addressLine1} onChange={handleCustomerChange} required /></label>
                      <label>Apartment, suite, etc. (optional)<input name="addressLine2" autoComplete="address-line2" maxLength={100} value={customer.addressLine2} onChange={handleCustomerChange} /></label>
                      <label>City<input name="city" autoComplete="address-level2" maxLength={100} value={customer.city} onChange={handleCustomerChange} required /></label>
                      <label>State / region<input name="region" autoComplete="address-level1" maxLength={100} value={customer.region} onChange={handleCustomerChange} required /></label>
                      <label>Postal code<input name="postalCode" autoComplete="postal-code" maxLength={20} value={customer.postalCode} onChange={handleCustomerChange} required /></label>
                      <label>Country<input name="country" autoComplete="country-name" maxLength={100} value={customer.country} onChange={handleCustomerChange} required /></label>
                    </div>
                  </>
                )}

                {checkoutStep === 2 && (
                  <>
                    <p className="checkout-intro">Choose whether to pay in full or reserve with a 50% downpayment.</p>
                    <fieldset className="checkout-choice">
                      <legend>How would you like to order?</legend>
                      <label className={`checkout-option${paymentPlan === 'full' ? ' is-selected' : ''}`}>
                        <input type="radio" name="paymentPlan" value="full" required checked={paymentPlan === 'full'} onChange={() => {
                          setPaymentPlan('full')
                          startNewOrderRequest()
                        }} />
                        <span><strong>Purchase now with full payment</strong><small>Amount requested now: {money(orderSubtotalCents / 100)}</small></span>
                      </label>
                      <label className={`checkout-option${paymentPlan === 'reserve' ? ' is-selected' : ''}`}>
                        <input type="radio" name="paymentPlan" value="reserve" required checked={paymentPlan === 'reserve'} onChange={() => {
                          setPaymentPlan('reserve')
                          startNewOrderRequest()
                        }} />
                        <span><strong>Reserve with a 50% downpayment</strong><small>Reserve amount: {money(reserveCents / 100)} (50% of total before shipping and tax)</small></span>
                      </label>
                    </fieldset>
                  </>
                )}

                {checkoutStep === 3 && (
                  <>
                    <p className="checkout-intro">Select how you would like an agent to arrange your {paymentPlan === 'full' ? 'full payment' : '50% downpayment'}.</p>
                    <fieldset className="checkout-choice checkout-payment-choice">
                      <legend>Payment method</legend>
                      <div className="payment-methods">
                        {paymentMethods.map((method) => (
                          <label className={`payment-method${paymentMethod === method.id ? ' is-selected' : ''}`} key={method.id}>
                            <input
                              type="radio"
                              name="paymentMethod"
                              value={method.id}
                              required
                              checked={paymentMethod === method.id}
                              onChange={() => {
                                setPaymentMethod(method.id)
                                startNewOrderRequest()
                              }}
                            />
                            <PaymentBrand method={method.id} />
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <p className="checkout-disclaimer">Selecting a method does not charge you. An agent will contact you to arrange payment.</p>
                  </>
                )}
                {orderError && <p className="checkout-message checkout-message--error" role="alert">{orderError}</p>}
                <div className="checkout-actions">
                  {checkoutStep > 1 && (
                    <button className="button button--light checkout-back" type="button" onClick={() => setCheckoutStep((step) => step - 1)}>
                      Back
                    </button>
                  )}
                  <button className="button button--dark checkout-next" type="submit" disabled={submitting || checkingAccount}>
                    {submitting ? 'Submitting order…' : checkoutStep < 3 ? 'Next' : 'Confirm order'}
                  </button>
                </div>
              </section>
            </form>
          ) : (
            <div className="cart-login">
              <h2>Sign in required</h2>
              <p>You can review your cart, but you must be signed in to place an order.</p>
              <a className="button button--dark checkout-signin" href="/account">Sign in or create an account</a>
            </div>
          )}
        </>
      ) : (
        <div className="empty-cart">
          <span className="empty-cart__icon"><Icon name="bag" size={36} /></span>
          <h2>Your cart is empty</h2>
          <a className="button button--dark" href="/pages/shop">Continue shopping</a>
        </div>
      )}
    </main>
  )
}

function SearchPage() {
  const initialQuery = new URLSearchParams(window.location.search).get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const matchingProducts = [...products, ...parts].filter((product) => product.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <main id="MainContent" className="search-page">
      <div className="collection-heading"><h1>Search</h1></div>
      <form className="search-page__form" action="/search">
        <input name="q" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" aria-label="Search products" />
        <button type="submit" aria-label="Submit search"><Icon name="search" /></button>
      </form>
      {query && <p className="search-results-count">{matchingProducts.length} results for “{query}”</p>}
      <div className="product-grid collection-grid">{matchingProducts.map((product) => <ProductCard product={product} key={product.slug} />)}</div>
    </main>
  )
}

function ContentPage({ title, subtitle, children }) {
  return (
    <main id="MainContent" className="content-page">
      <div className="collection-heading"><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
      <div className="content-page__body">{children}</div>
    </main>
  )
}

function readCartItems() {
  const storedItems = window.localStorage.getItem('ruinax-cart')
  if (!storedItems) return []

  const items = JSON.parse(storedItems)
  if (!Array.isArray(items) || items.some((item) =>
    !item || typeof item.slug !== 'string' || !Number.isInteger(item.quantity) || item.quantity < 1
  )) {
    throw new Error('Saved cart data is invalid')
  }

  return items
}

function readCustomizationRequest() {
  const stored = window.localStorage.getItem('crazycart-customization')
  if (!stored) return null
  const request = JSON.parse(stored)
  if (!request || !Array.isArray(request.cartSlugs) || request.cartSlugs.length === 0
    || request.cartSlugs.some((slug) => typeof slug !== 'string')
    || typeof request.description !== 'string' || typeof request.designImage !== 'string') {
    throw new Error('Saved customization data is invalid')
  }
  return request
}

function WholesalePage() {
  return (
    <ContentPage title="Wholesale Inquiries" subtitle="Partner with us for bulk orders and special pricing">
      <p>We welcome wholesale partnerships and bulk orders. Contact us with your business details and requirements, and our team will get back to you within 24–48 hours.</p>
      <h2>Get in touch</h2>
      <p>Chat with our wholesale team on WhatsApp or TikTok.</p>
      <div className="contact-methods">
        <span className="contact-methods__static"><Icon name="arrow" /> crazycartus@gmail.com</span>
        <a href="https://wa.me/17609759786" target="_blank" rel="noreferrer"><Icon name="arrow" /> WhatsApp</a>
        <a href={tiktokProfileUrl} target="_blank" rel="noreferrer"><Icon name="arrow" /> TikTok</a>
      </div>
      <p className="contact-details">2051 W 3rd St, Cleveland, OH 44113</p>
    </ContentPage>
  )
}

function ShippingReturnsPage() {
  return (
    <ContentPage title="Shipping, Returns & Cancellations" subtitle="Everything you need to know about our policies">
      <section className="policy-section">
        <h2>Free Shipping</h2>
        <p>Free sea freight shipping is available on orders of two or more carts. Shipping costs for smaller orders are shown at checkout.</p>
      </section>
      <section className="policy-section">
        <h2>Estimated Shipping Times</h2>
        <ul>
          <li>US &amp; Canada (Economy Sea Freight): 50 business days</li>
          <li>US &amp; Canada (Express): 5–7 business days (coming soon)</li>
          <li>Europe: 35–45 business days</li>
          <li>Australia: 18–25 business days</li>
          <li>Russia (to Moscow): 18–25 business days</li>
          <li>New Zealand / Mexico / Serbia / Bosnia &amp; Herzegovina / Albania: Approximately 50 business days after shipment departure</li>
        </ul>
        <p><strong>Europe countries:</strong> Germany, Belgium, Luxembourg, Netherlands, Austria, Poland, Czech Republic, Slovenia, Denmark, France, Spain, Italy, Finland, Sweden, Portugal, Hungary, Bulgaria, Estonia, Greece, Ireland, Croatia, Latvia, Lithuania, Romania.</p>
        <p><strong>Disclaimer:</strong> Shipping timelines are estimates only and do not constitute a binding guarantee. Delivery times may vary due to customs clearance, port delays, or carrier performance. CrazyCart is not responsible for delays once shipments leave our facility.</p>
        <p>International deliveries may be subject to customs delays beyond our estimated timeframes.</p>
      </section>
      <section className="policy-section">
        <h2>Returns &amp; Exchanges</h2>
        <p>Returns are accepted within 15 days of delivery, provided items are unused, unassembled, and in their original packaging with all components and manuals included. Any item showing signs of use, assembly, modification, or wear will be rejected and not eligible for a refund.</p>
        <h3>Return Process:</h3>
        <ol>
          <li>Contact CrazyCart Support for a return authorization and label.</li>
          <li>Repack the product securely in the original box.</li>
          <li>Ship within 7 days after receiving the return label.</li>
          <li>Refunds are processed within 5–7 business days after inspection.</li>
        </ol>
        <h3>Additional Terms:</h3>
        <ul>
          <li>Unauthorized returns will not be accepted.</li>
          <li>Return shipping costs are deducted from your refund unless the product arrived damaged or defective.</li>
          <li>Items returned without all original packaging or components may incur a restocking fee of up to 20%.</li>
          <li>CrazyCart reserves the right to deny any return that does not meet these conditions.</li>
        </ul>
      </section>
      <section className="policy-section">
        <h2>Order Cancellations</h2>
        <p>Orders can be cancelled within 24 hours of placement. After this period, orders enter processing and cannot be cancelled.</p>
        <h3>How to Cancel:</h3>
        <ol>
          <li>Contact our support team immediately with your order number.</li>
          <li>Cancellation confirmation will be sent via email.</li>
          <li>Refunds for cancelled orders are processed within 3–5 business days.</li>
        </ol>
        <h3>Additional Terms:</h3>
        <ul>
          <li>Orders that have entered production, fulfillment, or shipping cannot be cancelled.</li>
          <li>Custom or special-order items are non-cancellable once processing begins.</li>
          <li>If an order has shipped, it may be eligible for return after delivery.</li>
          <li>CrazyCart reserves the right to refuse or delay cancellations for orders already in transit or awaiting carrier pickup.</li>
        </ul>
      </section>
    </ContentPage>
  )
}

function WarrantyPage() {
  return (
    <ContentPage title="Warranty" subtitle="1-Year Limited Warranty — manufacturer defects on non-wear parts. Claims handled by CrazyCart.">
      <section className="policy-section"><h2>Coverage</h2><p>1-Year Limited Warranty from delivery date covering manufacturer defects on non-wear parts. Replacement or repair at CrazyCart's discretion.</p></section>
      <section className="policy-section"><h2>Not Covered</h2><p>Normal wear and tear, misuse, accidents, improper assembly, consumables (tires, tubes, brake pads, grips, scratches).</p></section>
      <section className="policy-section"><h2>How to File a Claim</h2><ol><li>Message us via the <a href="/pages/contact">Contact page</a> with your order number, photos or video.</li><li>Describe the issue and troubleshooting done.</li><li>CrazyCart replies within 2 business days.</li></ol></section>
      <section className="policy-section"><h2>After Approval</h2><p>CrazyCart may send a replacement or request inspection. Customer pays shipping if not defect-related.</p></section>
      <section className="policy-section"><h2>Documentation Required</h2><p>Order number, photos or video, and contact information.</p></section>
      <section className="policy-section"><h2>Legal Note</h2><p>Warranty applies to the original purchaser only. CrazyCart determines eligibility and remedy.</p></section>
    </ContentPage>
  )
}

function FAQPage() {
  return (
    <ContentPage title="Frequently Asked Questions">
      <p>Use buttons below to jump to section</p>
      <nav className="faq-jumps" aria-label="FAQ sections">
        {faqSections.map((section, index) => <a href={`#faq-${index}`} key={section.title}>{section.title}</a>)}
      </nav>
      {faqSections.map((section, index) => (
        <section className="faq-section" id={`faq-${index}`} key={section.title}>
          <h2>{section.title}</h2>
          {section.questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Icon name="chevron" size={18} /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      ))}
    </ContentPage>
  )
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function submitContact(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    const values = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.get('name'),
          email: values.get('email'),
          orderReference: values.get('order'),
          message: values.get('message'),
          website: values.get('website'),
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Your message could not be submitted.')
      setSubmitted(true)
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <ContentPage title="Contact Us">
      <p>For Wholesale inquiries, please use the contact information on our <a href="/pages/wholesale">Wholesale page</a>.</p>
      <p className="contact-intro">Need help with your CrazyCart Drift Cart? Whether it’s shipping, parts, or warranty support, our team’s got you covered. Fill out the form below — most inquiries are answered within 24–48 hours.</p>
      <p className="contact-details">Email: <a href="mailto:crazycartus@gmail.com">crazycartus@gmail.com</a><br />Address: 2051 W 3rd St, Cleveland, OH 44113</p>
      {submitted ? (
        <p className="form-note" role="status">Thank you for contacting CrazyCart. Your message has been sent to our support team.</p>
      ) : (
        <form className="contact-form" onSubmit={submitContact}>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Order number (optional)<input name="order" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <label className="honeypot" aria-hidden="true">Leave this field blank<input name="website" tabIndex="-1" autoComplete="off" /></label>
          {error && <p className="checkout-message checkout-message--error" role="alert">{error}</p>}
          <button className="button button--dark" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'}</button>
        </form>
      )}
    </ContentPage>
  )
}

function SupportLauncher() {
  const [open, setOpen] = useState(false)
  return (
    <aside className="support-launcher">
      {open && (
        <section className="support-launcher-panel" aria-label="CrazyCart support options">
          <strong>How can we help?</strong>
          <a href="/pages/chat">Chat with an agent</a>
          <a href="https://wa.me/17609759786" target="_blank" rel="noreferrer">WhatsApp</a>
        </section>
      )}
      <button
        className="support-launcher-toggle"
        type="button"
        aria-label={open ? 'Close support options' : 'Open support options'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">{open ? '×' : '?'}</span>{open ? 'Close support' : 'Need help?'}
      </button>
    </aside>
  )
}

function App() {
  const path = window.location.pathname
  const [cartItems, setCartItems] = useState(readCartItems)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const currentProduct = path.startsWith('/products/')
    ? products.find((product) => path === `/products/${product.slug}`)
    : null
  const currentPart = path.startsWith('/products/')
    ? parts.find((part) => path.endsWith(part.slug))
    : null

  useEffect(() => {
    window.localStorage.setItem('ruinax-cart', JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    if (currentProduct) document.title = `${currentProduct.name} – CrazyCart`
    else if (currentPart) document.title = `${currentPart.name} – CrazyCart`
    else if (path === '/collections/parts') document.title = 'Replacement Parts – CrazyCart'
    else if (path.startsWith('/collections/')) {
      const category = shopCategories.find((item) => item.slug === path.slice('/collections/'.length))
      document.title = category ? `${category.title} – CrazyCart` : 'CrazyCart Shop'
    }
    else if (path === '/pages/shop') document.title = 'Shop Crazy Carts – CrazyCart'
    else if (path === '/pages/customization') document.title = 'Request Customization – CrazyCart'
    else if (path === '/cart') document.title = 'Your cart – CrazyCart'
    else if (path === '/pages/wholesale') document.title = 'Wholesale – CrazyCart'
    else if (path === '/pages/warranty') document.title = 'Warranty – CrazyCart'
    else if (path === '/pages/shipping-returns') document.title = 'Shipping & Returns – CrazyCart'
    else if (path === '/pages/faq') document.title = 'FAQ – CrazyCart'
    else if (path === '/pages/contact') document.title = 'Contact – CrazyCart'
    else if (path === '/pages/chat') document.title = 'Chat with an Agent – CrazyCart'
    else if (path === '/admin') document.title = 'Admin Dashboard – CrazyCart'
    else if (path === '/account' || path === '/account/login') document.title = 'Your Account – CrazyCart'
    else if (path === '/policies/privacy-policy') document.title = 'Privacy Policy – CrazyCart'
    else if (path === '/policies/terms-and-conditions') document.title = 'Terms and Conditions – CrazyCart'
    else document.title = 'CrazyCart Performance Electric Drift Carts - Shop Online'
  }, [currentPart, currentProduct, path])

  const addToCart = (product, quantity) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.slug === product.slug)
      if (existingItem) {
        return items.map((item) => item.slug === product.slug
          ? { ...item, quantity: item.quantity + quantity }
          : item)
      }
      return [...items, { slug: product.slug, quantity }]
    })
  }

  const updateCartQuantity = (slug, quantity) => {
    setCartItems((items) => quantity < 1
      ? items.filter((item) => item.slug !== slug)
      : items.map((item) => item.slug === slug ? { ...item, quantity } : item))
  }

  const clearCart = () => {
    setCartItems([])
    window.localStorage.removeItem('crazycart-customization')
  }

  let page
  if (currentProduct) page = <ProductPage product={currentProduct} onAddToCart={addToCart} />
  else if (currentPart) page = <PartPage product={currentPart} onAddToCart={addToCart} />
  else if (path.startsWith('/collections/')) {
    page = <CollectionPage slug={path.slice('/collections/'.length)} />
  } else if (path === '/cart') page = <CartPage cartItems={cartItems} onUpdateQuantity={updateCartQuantity} onClearCart={clearCart} />
  else if (path === '/search') page = <SearchPage />
  else if (path === '/pages/shop') page = <ShopPage />
  else if (path === '/pages/customization') page = <CustomizationPage />
  else if (path === '/pages/wholesale') page = <WholesalePage />
  else if (path === '/pages/shipping-returns') page = <ShippingReturnsPage />
  else if (path === '/pages/warranty') page = <WarrantyPage />
  else if (path === '/pages/faq') page = <FAQPage />
  else if (path === '/pages/contact') page = <ContactPage />
  else if (path === '/pages/chat') page = <SupportPage />
  else if (path === '/admin') page = <AdminPage />
  else if (path === '/account' || path === '/account/login') page = <AccountPage />
  else if (path === '/policies/privacy-policy') page = <PolicyPage />
  else if (path === '/policies/terms-and-conditions') page = <TermsAndConditionsPage />
  else if (path.startsWith('/pages/')) {
    page = <ContentPage title="About CrazyCart"><p>Get in touch with CrazyCart for help with your drift cart.</p><a href="mailto:crazycartus@gmail.com">Contact CrazyCart</a><p>2051 W 3rd St, Cleveland, OH 44113</p></ContentPage>
  } else if (path.startsWith('/policies/')) {
    page = <ContentPage title="Policy page not found"><p>Choose a policy link in the footer to view the current policy pages.</p></ContentPage>
  } else page = <HomePage />

  return (
    <>
      <a className="skip-link" href="#MainContent">Skip to content</a>
      <Header cartCount={cartCount} />
      {page}
      <SupportLauncher />
      <Footer />
    </>
  )
}

export default App
