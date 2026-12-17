import { API_CONFIG } from '../../config/api';

export interface ScannedImage {
  uri: string;
  base64?: string | null;
  fileName?: string;
  type?: string;
}

export interface MerchantScanPayload {
  tagId: string;
  storeId?: string;
  name?: string;
  price?: string;
  image: ScannedImage;
}

export interface UserScanPayload {
  userId?: string;
  storeId?: string;
  topK?: number;
  image: ScannedImage;
}

function appendImage(formData: FormData, image: ScannedImage) {
  const mimeType =
    image.type && image.type.includes('/') ? image.type : 'image/jpeg';
  const fileName = image.fileName || 'scan.jpg';

  formData.append('image', {
    uri: image.uri,
    name: fileName,
    type: mimeType,
  } as any);
}

export async function checkImageClarity(image: ScannedImage) {
  if (!image.base64) {
    throw new Error('Image base64 data is missing.');
  }
  const res = await fetch(`${API_CONFIG.BASE_URL}/scan/check-clarity-b64`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image_base64: image.base64 }),
  });
  if (!res.ok) throw new Error(`Clarity check failed: ${res.status}`);
  return res.json() as Promise<{
    is_clear: boolean;
    sharpness_score: number;
    brightness: number;
    reason: string | null;
  }>;
}

export async function uploadMerchantScan(payload: MerchantScanPayload) {
  if (!payload.image.base64) {
    throw new Error('Image base64 data is missing.');
  }
  const res = await fetch(`${API_CONFIG.BASE_URL}/merchant/scan-b64`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      tag_id: payload.tagId,
      store_id: payload.storeId ?? 'default_store',
      name: payload.name ?? null,
      price: payload.price ? Number(payload.price) : null,
      image_base64: payload.image.base64,
    }),
  });
  if (!res.ok) throw new Error(`Merchant scan failed: ${res.status}`);
  return res.json();
}

export async function fetchMerchantProducts(storeId?: string) {
  const query = storeId ? `?store_id=${encodeURIComponent(storeId)}` : '';
  const res = await fetch(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MERCHANT_PRODUCTS}${query}`,
  );
  if (!res.ok) throw new Error(`Fetch products failed: ${res.status}`);
  return res.json();
}

export async function uploadUserScan(payload: UserScanPayload) {
  if (!payload.image.base64) {
    throw new Error('Image base64 data is missing.');
  }
  const res = await fetch(`${API_CONFIG.BASE_URL}/user/scan-b64`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      user_id: payload.userId ?? 'anonymous',
      store_id: payload.storeId ?? null,
      top_k: payload.topK ?? 5,
      image_base64: payload.image.base64,
    }),
  });
  if (!res.ok) throw new Error(`User scan failed: ${res.status}`);
  return res.json();
}
