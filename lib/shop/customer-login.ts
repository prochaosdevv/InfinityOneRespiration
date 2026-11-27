// Persists the "existing customer" login (from UpgradeLoginFlow) across page
// navigations, so the checkout page can prefill billing/shipping from it too.
export const CUSTOMER_LOGIN_STORAGE_KEY = 'capnogo_customer_login'

export function getStoredCustomerLogin(): any | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem(CUSTOMER_LOGIN_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem(CUSTOMER_LOGIN_STORAGE_KEY)
    return null
  }
}

export function setStoredCustomerLogin(data: any) {
  localStorage.setItem(CUSTOMER_LOGIN_STORAGE_KEY, JSON.stringify(data))
}

export function clearStoredCustomerLogin() {
  localStorage.removeItem(CUSTOMER_LOGIN_STORAGE_KEY)
}
