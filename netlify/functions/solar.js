import { getStore } from '@netlify/blobs';
import { handleSolar } from '../solar.js';

export default (request) => handleSolar(request, { store: getStore('solar'), token: process.env.SOLAR_TOKEN });

export const config = { path: '/api/solar' };
