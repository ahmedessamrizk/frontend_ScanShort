export const getQrCodeUrl = (shortCode) =>
  `${import.meta.env.VITE_API_BASE_URL}/urls/${shortCode}/qr`;
