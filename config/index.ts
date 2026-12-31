export const API_URL = process.env.NEXT_PUBLIC_API;
/** infinityone-api: the /admin login and the editable page content. The shop uses API_URL. */
export const CONTENT_API_URL = process.env.NEXT_PUBLIC_CONTENT_API;
export const SITE_ID = process.env.NEXT_PUBLIC_SITE_ID;
export const IMAGE_URL= "https://capno-product-image.s3.amazonaws.com";
export const STATIC_PRICE = Number(process.env.NEXT_PUBLIC_STATIC_PRICE ?? 250);
export const MOLLIE_API_KEY = process.env.NEXT_PUBLIC_MOLLIE_API_KEY ?? "test_9u8BQswV6mKh3HRyMh2HqJHCyTnJSz";