import type { APIRoute } from 'astro';
import { handleMcpRequest } from '../../lib/mcp-handler';

export const prerender = false;

export const ALL: APIRoute = ({ request }) => handleMcpRequest(request);
