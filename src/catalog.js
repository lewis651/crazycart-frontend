const cartImageFiles = import.meta.glob('./assets 2/**/*.{avif,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
  query: '?url',
})

function getCartImages(folder, cartNumber) {
  const cartFolder = folder === 'customized' ? 'cus' : 'car'
  const prefix = `./assets 2/${folder}/${cartFolder} ${cartNumber}/`
  const images = Object.entries(cartImageFiles)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([firstPath], [secondPath]) => {
      const firstName = firstPath.split('/').pop().replace(/\.[^.]+$/, '')
      const secondName = secondPath.split('/').pop().replace(/\.[^.]+$/, '')
      const firstNumber = Number(firstName.match(/\s+(\d+)$/)?.[1] || 0)
      const secondNumber = Number(secondName.match(/\s+(\d+)$/)?.[1] || 0)
      return firstNumber - secondNumber || firstName.localeCompare(secondName)
    })
    .map(([, image]) => image)

  if (!images.length) {
    throw new Error(`No product images found for ${folder}, cart ${cartNumber}`)
  }

  return images
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const xlDetails = [
  ['Age recommendation', '16 and up'],
  ['Top speed', 'Up to 14 mph (23 km/h)'],
  ['Run time', 'Up to 40 minutes'],
  ['Motor', '500W high-torque motor with a 9-tooth sprocket'],
  ['Battery', '36V (three 12V) sealed lead-acid, rechargeable'],
  ['Maximum rider weight', '240 lb (109 kg)'],
  ['Frame', 'Powder-coated steel'],
  ['Front tire', '8 x 2 in pneumatic'],
  ['Rear wheels', 'Dual-inclined caster wheels with coreless urethane wheels'],
  ['Steering', '1:1 steering ratio with drift bar'],
  ['Seat', 'Raised bucket style'],
  ['Assembly', 'No assembly required'],
  ['Dimensions', '42.9 x 30.1 x 26.2 in'],
  ['Product weight', '111.77 lb (50.7 kg)'],
]

const shiftDetails = [
  ['Age recommendation', '6+ in low-speed mode; 8+ in high-speed mode'],
  ['Top speed', '2.5 mph low / 8 mph high'],
  ['Run time', 'Up to 80 minutes low / 40 minutes high'],
  ['Motor', '90W Power Core hub motor'],
  ['Battery', '12V sealed lead-acid, rechargeable'],
  ['Maximum rider weight', '150 lb (68 kg)'],
  ['Frame', 'Lightweight, high-impact polymer'],
  ['Steering', '1:1 steering ratio'],
  ['Front wheel', '6 in airless, flat-free design'],
  ['Rear wheels', 'Fixed-incline casters with urethane wheels'],
  ['Seat', 'Bucket style'],
  ['Assembly', 'Some assembly required'],
  ['Dimensions', '30.35 x 20.66 x 12.8 in'],
]

const sportDetails = [
  ['Age recommendation', '9 and up'],
  ['Top speed', 'Up to 12 mph (19 km/h)'],
  ['Run time', 'Up to 40 minutes'],
  ['Motor', '250W variable-speed, high-torque, chain-driven'],
  ['Battery', '24V (two 12V) sealed lead-acid, rechargeable'],
  ['Maximum rider weight', '200 lb (90.7 kg)'],
  ['Frame', 'Powder-coated steel'],
  ['Steering', 'Drift bar with 360-degree-plus steering'],
  ['Front wheel', 'High-impact pneumatic tire'],
  ['Rear wheels', 'Dual inclined caster wheels'],
  ['Seat', 'Bucket style'],
  ['Includes', 'Battery charger, flag, and front stabilizer posts'],
  ['Assembly', 'Assembly required'],
]

function createProduct({ name, category, family, folder, cartNumber, price, details, description }) {
  return {
    name,
    slug: slugify(`${category}-${name}-${cartNumber}`),
    category,
    family,
    price,
    images: getCartImages(folder, cartNumber),
    details,
    description,
  }
}

const xlProducts = Array.from({ length: 4 }, (_, index) => createProduct({
  name: 'Crazy Cart XL',
  category: 'crazy-cart-xl',
  family: 'Crazy Cart XL',
  folder: 'crazy cart xl',
  cartNumber: index + 1,
  price: 1159.99,
  details: xlDetails,
  description: 'A full-size drift cart with a powder-coated steel frame, 36V power, a high-torque motor, and a rider-controlled drift bar.',
}))

const shiftPrices = [1100, 1300, 1200]
const shiftProducts = Array.from({ length: 3 }, (_, index) => createProduct({
  name: 'Crazy Cart Shift',
  category: 'crazy-cart-shift',
  family: 'Crazy Cart Shift',
  folder: 'crazy cart shift',
  cartNumber: index + 1,
  price: shiftPrices[index],
  details: shiftDetails,
  description: 'A compact drift cart with adjustable high- and low-speed settings, a maintenance-free hub motor, and a lightweight frame.',
}))

const sportPrices = [1719.19, 2200, 2000, 3000, 1900]
const allSportProducts = Array.from({ length: 5 }, (_, index) => createProduct({
  name: 'Crazy Cart Sport',
  category: 'crazy-cart-sport',
  family: 'Crazy Cart Sport',
  folder: 'crazy cart sport',
  cartNumber: index + 1,
  price: sportPrices[index],
  details: sportDetails,
  description: 'A steel-framed drift cart with a variable-speed foot pedal, a chain-driven motor, and a rider-controlled drift bar.',
}))

const sportFourMovedToCustomized = {
  ...allSportProducts[3],
  slug: slugify('customized-crazy-cart-sport-transfer'),
  category: 'customized-crazy-carts',
  family: 'Customized Crazy Carts',
  description: 'Crazy Cart Sport cart 4, moved to the customized collection with its documented specifications.',
}
const sportProducts = allSportProducts.filter((_, index) => index !== 3)

const moddedProducts = [
  {
    name: 'Modded Crazy Cart XL',
    source: xlProducts[0],
    price: xlProducts[0].price + 100,
    details: xlDetails.map(([label, value]) => {
      if (label === 'Top speed') return [label, 'Up to 42 mph']
      if (label === 'Age recommendation') return [label, 'Adult riders only; follow local age and safety requirements']
      if (label === 'Motor') return [label, 'Performance-modified motor; power rating not provided']
      return [label, value]
    }).concat([['Riding guidance', 'Closed-course use only; wear a helmet and protective gear.']]),
    description: 'A performance-tuned XL build with a tested top speed of up to 42 mph.',
  },
  {
    name: 'Modded Crazy Cart Shift',
    source: shiftProducts[0],
    price: shiftProducts[0].price + 100,
    details: shiftDetails.map(([label, value]) => {
      if (label === 'Top speed') return [label, '2.5 mph low / 35 mph high']
      if (label === 'Age recommendation') return [label, 'Adult riders only; follow local age and safety requirements']
      if (label === 'Motor') return [label, 'Performance-modified motor; power rating not provided']
      return [label, value]
    }).concat([['Riding guidance', 'Closed-course use only; wear a helmet and protective gear.']]),
    description: 'A performance-tuned Shift build with a tested high-speed setting of up to 35 mph.',
  },
  {
    name: 'Modded Crazy Cart Sport',
    source: sportProducts[0],
    price: sportProducts[0].price + 100,
    details: sportDetails.map(([label, value]) => {
      if (label === 'Top speed') return [label, 'Up to 38 mph']
      if (label === 'Age recommendation') return [label, 'Adult riders only; follow local age and safety requirements']
      if (label === 'Motor') return [label, 'Performance-modified motor; power rating not provided']
      return [label, value]
    }).concat([['Riding guidance', 'Closed-course use only; wear a helmet and protective gear.']]),
    description: 'A performance-tuned Sport build with a tested top speed of up to 38 mph.',
  },
].map(({ name, source, price, details, description }) => ({
  ...source,
  name,
  slug: slugify(`modded-${source.family}`),
  category: 'modded-crazy-carts',
  family: 'Modded Crazy Carts',
  price,
  details,
  description,
}))

const customizedListings = [
  { name: 'Crazy Cart Sport: Merica', price: 2800 },
  { name: 'Crazy Cart Sport: Flamingo', price: 2500 },
  { name: 'Crazy Cart Sport: Starfish', price: 2800 },
  { name: 'Crazy Cart Sport: Checker', price: 3000 },
  { name: 'Crazy Cart Sport: Supra', price: 2900 },
  { name: 'Crazy Cart Sport: Grinch', price: 3500 },
  { name: 'Crazy Cart Shift: Lakers', price: 3800 },
  { name: 'Crazy Cart Shift: Golden State Warriors', price: 3800 },
  { name: 'Crazy Cart Sport: Doomsday', price: 4000 },
  { name: 'Crazy Cart XL: BMW M-Sport', price: 3900 },
  { name: 'Crazy Cart XL: GTA VI', price: 4000 },
]
const customizedProducts = customizedListings.map((listing, index) => {
  const details = [...sportDetails]
  if (index < 6) details.push(['Lighting', 'Custom LED lights'])
  return createProduct({
    ...listing,
    category: 'customized-crazy-carts',
    family: 'Customized Crazy Carts',
    folder: 'customized',
    cartNumber: index + 1,
    details,
    description: `A custom ${listing.name.replace(/:.*/, '')} design with specifications from the supplied product information.`,
  })
})

const customizedModdedProducts = customizedProducts.slice(0, 6).map((product, index) => {
  const speed = [38, 39, 40, 41, 42, 45][index]
  return {
    ...product,
    name: `Modded ${product.name}`,
    slug: slugify(`customized-moded-${product.slug}`),
    category: 'crazy-cart-customized-moded',
    family: 'Crazy Cart Customized Moded',
    price: product.price + 100,
    details: product.details.map(([label, value]) => {
      if (label === 'Top speed') return [label, `Up to ${speed} mph`]
      if (label === 'Age recommendation') return [label, 'Adult riders only; follow local age and safety requirements']
      if (label === 'Motor') return [label, 'Performance-modified motor; power rating not provided']
      return [label, value]
    }).concat([['Riding guidance', 'Closed-course use only; wear a helmet and protective gear.']]),
    description: `A modified custom design with a tested top speed of up to ${speed} mph.`,
  }
})

export const products = [
  ...xlProducts,
  ...shiftProducts,
  ...sportProducts,
  ...moddedProducts,
  ...customizedProducts,
  sportFourMovedToCustomized,
  ...customizedModdedProducts,
]

export const shopCategories = [
  {
    title: 'CRAZY CART XL',
    slug: 'crazy-cart-xl',
    description: 'Full-size carts with room to move and high-torque performance.',
  },
  {
    title: 'CRAZY CART SHIFT',
    slug: 'crazy-cart-shift',
    description: 'Compact carts with adjustable speed settings for different riders.',
  },
  {
    title: 'CRAZY CART SPORT',
    slug: 'crazy-cart-sport',
    description: 'Steel-framed drift carts with a rider-controlled drift bar.',
  },
  {
    title: 'MODDED CRAZY CARTS',
    slug: 'modded-crazy-carts',
    description: 'Performance-tuned XL, Shift, and Sport builds.',
  },
  {
    title: 'CUSTOMIZED CRAZY CARTS',
    slug: 'customized-crazy-carts',
    description: 'Personalized designs with their model specifications.',
  },
  {
    title: 'CRAZY CART CUSTOMIZED MODED',
    slug: 'crazy-cart-customized-moded',
    description: 'Customized Crazy Carts with tested high-speed performance upgrades.',
  },
].map((category) => ({
  ...category,
  href: `/collections/${category.slug}`,
  image: products.find((product) => product.category === category.slug).images[0],
}))
