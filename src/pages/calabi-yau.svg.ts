// The still drawing of the opening figure, made when the site is built.
import type { APIRoute } from 'astro';
import { renderSvg } from '../lib/calabi-yau';

export const GET: APIRoute = () =>
  new Response(renderSvg(), { headers: { 'Content-Type': 'image/svg+xml' } });
