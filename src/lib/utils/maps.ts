import { site } from '$lib/data/site';

const { googleMaps } = site;

/** Opens the exact view from Google Maps (same as address bar link) */
export function googleMapsLink(): string {
  return googleMaps.url;
}

/** Embedded map — pinned to the verified place coordinates */
export function googleMapsEmbed(): string {
  const { lat, lng, zoom } = googleMaps;
  const label = encodeURIComponent('Kavour Physio');
  return `https://maps.google.com/maps?q=${lat},${lng}+(${label})&ll=${lat},${lng}&z=${zoom}&hl=el&output=embed`;
}
