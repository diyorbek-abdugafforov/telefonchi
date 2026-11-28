import { handleMockApi } from './mockData';

const API_URL = '/api';

// Vercel yoki serverless static hosting muhitida ishlayotganini aniqlash
let isMockOnly = typeof window !== 'undefined' && (
  window.location.hostname.includes('vercel.app') ||
  window.location.hostname.includes('vercel') ||
  window.location.hostname.includes('netlify.app') ||
  window.location.hostname.includes('github.io')
);

export async function apiRequest(endpoint, options = {}) {
  // Agar Vercel yoki statik xostingda bo'lsa, to'g'ridan-to'g'ri frontend mock tizimiga yo'naltirish
  if (isMockOnly) {
    try {
      return await handleMockApi(endpoint, options);
    } catch (err) {
      console.error(`Mock API Error on ${endpoint}:`, err);
      throw err;
    }
  }

  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const config = {
    ...options,
    headers
  };

  if (options.body && typeof options.body === 'object' && !(options.body instanceof FormData)) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const res = await fetch(`${API_URL}${endpoint}`, config);
    
    let data;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await res.json();
    } else {
      const text = await res.text();
      // Vercel yoki Nginx 404 HTML sahifa qaytarganda mock tizimga o'tish
      if (!res.ok || text.startsWith('<!DOCTYPE') || text.startsWith('<html') || text.includes('The page could not be found')) {
        console.warn(`[API] Server HTML/404 qaytardi (${res.status}). Frontend avtonom mock tizimiga o'tilmoqda.`);
        isMockOnly = true;
        return await handleMockApi(endpoint, options);
      }
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.warn(`[API] JSON parse xatoligi. Frontend avtonom mock tizimiga o'tilmoqda.`);
        isMockOnly = true;
        return await handleMockApi(endpoint, options);
      }
    }

    if (!res.ok) {
      if (res.status === 404) {
        console.warn(`[API] 404 xatosi. Frontend mock tizimiga o'tilmoqda.`);
        isMockOnly = true;
        return await handleMockApi(endpoint, options);
      }
      if (res.status === 401 || res.status === 403) {
        if (data.error && data.error.includes('majburan yopildi')) {
          localStorage.removeItem('token');
          window.location.reload();
        }
      }
      throw new Error(data.error || 'Serverda xatolik yuz berdi');
    }

    return data;
  } catch (err) {
    // Agar tarmoq uzilsa yoki backend o'chirilgan bo'lsa (Failed to fetch)
    console.warn(`[API] Backendga ulanib bo'lmadi (${err.message}). Frontend avtonom mock tizimiga o'tilmoqda.`);
    isMockOnly = true;
    return await handleMockApi(endpoint, options);
  }
}
