import { error } from '@sveltejs/kit';
import { services } from '$lib/data/services';
import type { ServiceSlug } from '$lib/data/services';

export function entries() {
  return services.map((s) => ({ slug: s.slug }));
}

export function load({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) error(404, 'Service not found');
  return { service, slug: params.slug as ServiceSlug };
}

export const prerender = true;
