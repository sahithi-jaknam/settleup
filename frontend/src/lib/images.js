/** Curated Unsplash photos (stable URLs). Use with <SmartImage>, which falls back to a gradient. */
const unsplash = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  dining: unsplash('1528605248644-14dd04022da1'),
  trip: unsplash('1539635278303-d4002c07eae3'),
  roadTrip: unsplash('1469854523086-cc02fe5d8800'),
  apartment: unsplash('1502672260266-1c1ef2d93688'),
  restaurant: unsplash('1543007630-9710e4a00a20'),
  city: unsplash('1477959858617-67f85cf4f1df'),
  sunsetFriends: unsplash('1511632765486-a01980e01a18'),
}
