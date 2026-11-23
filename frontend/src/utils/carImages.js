// High quality automotive images for car models and categories
export const CAR_CATEGORY_IMAGES = {
  sedan: [
    'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80', // Audi sedan
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80', // BMW sedan
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', // Mercedes sedan
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80', // White luxury sedan
  ],
  suv: [
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', // Modern SUV
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80', // Porsche SUV
    'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80', // Range Rover
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80', // Toyota Fortuner / SUV
  ],
  luxury: [
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80', // Mercedes AMG
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80', // BMW M Sport
    'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80', // Porsche
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80', // Sports Car
  ],
  hatchback: [
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80', // Compact car
    'https://images.unsplash.com/photo-1532581140115-3e355d1ed1de?auto=format&fit=crop&w=1200&q=80', // Mini Cooper
  ],
  ev: [
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80', // Tesla Model S
    'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=1200&q=80', // Modern EV
  ]
};

// Fallback selector by car details
export const getCarImage = (car) => {
  if (car?.imageUrl && car.imageUrl.startsWith('http')) {
    return car.imageUrl;
  }
  if (car?.image && car.image.startsWith('http')) {
    return car.image;
  }

  const modelLower = (car?.model || '').toLowerCase();
  const brandLower = (car?.brand || '').toLowerCase();
  const fuelLower = (car?.fuelType || '').toLowerCase();
  const seats = Number(car?.seatingCapacity || 5);

  if (fuelLower.includes('electric') || fuelLower.includes('ev') || modelLower.includes('tesla') || modelLower.includes('ev')) {
    return CAR_CATEGORY_IMAGES.ev[0];
  }

  if (seats > 5 || modelLower.includes('suv') || modelLower.includes('rover') || modelLower.includes('thar') || modelLower.includes('fortuner') || modelLower.includes('creta') || modelLower.includes('xuv')) {
    return CAR_CATEGORY_IMAGES.suv[seats % CAR_CATEGORY_IMAGES.suv.length];
  }

  if (brandLower.includes('bmw') || brandLower.includes('mercedes') || brandLower.includes('audi') || brandLower.includes('porsche')) {
    return CAR_CATEGORY_IMAGES.luxury[0];
  }

  if (modelLower.includes('swift') || modelLower.includes('i20') || modelLower.includes('polo') || seats <= 4) {
    return CAR_CATEGORY_IMAGES.hatchback[0];
  }

  return CAR_CATEGORY_IMAGES.sedan[0];
};

export const DEFAULT_HERO_IMAGE = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=85';
