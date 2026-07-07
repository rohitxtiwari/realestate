// locations.js
// Location support for the portal. Two layers:
//
// 1. A small curated list of major Indian cities/states used to power the
//    "browse by city" swatches and the search dropdown instantly (no network
//    round trip needed just to show the UI).
// 2. A live lookup against India Post's free Pincode API, so a user typing a
//    6-digit PIN code gets the real city/state/district filled in rather than
//    picking from a limited hardcoded list.
//
// GOING GLOBAL: to support locations outside India, swap `lookupPincode`
// for a geocoding API such as the GeoDB Cities API (RapidAPI) or the free
// OpenStreetMap Nominatim API (https://nominatim.openstreetmap.org/search?q=CITY&format=json).
// Both return city/region/country data keyed by free-text search, so the
// rest of the app (which just consumes { city, state, country }) doesn't
// need to change — only this file would.

export const INDIAN_CITIES = [
  { city: 'Mumbai', state: 'Maharashtra', material: 'basalt' },
  { city: 'New Delhi', state: 'Delhi', material: 'sandstone' },
  { city: 'Bengaluru', state: 'Karnataka', material: 'granite' },
  { city: 'Hyderabad', state: 'Telangana', material: 'granite' },
  { city: 'Kolkata', state: 'West Bengal', material: 'clay' },
  { city: 'Pune', state: 'Maharashtra', material: 'basalt' },
  { city: 'Jaipur', state: 'Rajasthan', material: 'sandstone' },
  { city: 'Chennai', state: 'Tamil Nadu', material: 'granite' },
  { city: 'Kochi', state: 'Kerala', material: 'teak' },
  { city: 'Ahmedabad', state: 'Gujarat', material: 'sandstone' },
  { city: 'Chandigarh', state: 'Punjab', material: 'granite' },
  { city: 'Dehradun', state: 'Uttarakhand', material: 'teak' },
];

/**
 * Look up an Indian PIN code using the free, public India Post API.
 * Docs: https://api.postalpincode.in
 * Returns { city, state, country } or null if not found / offline.
 */
export async function lookupPincode(pincode) {
  if (!/^\d{6}$/.test(pincode)) return null;
  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const data = await res.json();
    const record = data?.[0];
    if (record?.Status !== 'Success' || !record.PostOffice?.length) return null;
    const office = record.PostOffice[0];
    return {
      city: office.District,
      state: office.State,
      country: office.Country,
      locality: office.Name,
    };
  } catch (err) {
    console.warn('Pincode lookup failed (offline or blocked):', err.message);
    return null;
  }
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
