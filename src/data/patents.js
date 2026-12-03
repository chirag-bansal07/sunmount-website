// Patented SunMount designs get a "Patented Design" badge (components/PatentBadge.jsx):
//   - the end clamp: the accessory, and the End Clamp Assembly view on every system
//   - the Standing Seam 70 mm Type 1 and Type 2 clamps
// Variants and accessories carry `patented: true` in products.js / accessories.js;
// assembly views are matched by their label, so every End Clamp Assembly is covered.
export const isPatented = item => item?.patented === true || /^end clamp\b/i.test(item?.label ?? '')
