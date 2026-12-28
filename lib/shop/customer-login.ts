// Persists the "existing customer" login (from UpgradeLoginFlow) across page
// navigations, so the checkout page can prefill billing/shipping from it too.
// Kept in sessionStorage so personal details don't outlive the browser tab.
export const CUSTOMER_LOGIN_STORAGE_KEY = 'capnogo_customer_login'

export function getStoredCustomerLogin(): any | null {
  if (typeof window === 'undefined') return null
  // Logins used to be saved permanently; remove any left over from then.
  localStorage.removeItem(CUSTOMER_LOGIN_STORAGE_KEY)
  const raw = sessionStorage.getItem(CUSTOMER_LOGIN_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    sessionStorage.removeItem(CUSTOMER_LOGIN_STORAGE_KEY)
    return null
  }
}

export function setStoredCustomerLogin(data: any) {
  sessionStorage.setItem(CUSTOMER_LOGIN_STORAGE_KEY, JSON.stringify(data))
}

export function clearStoredCustomerLogin() {
  sessionStorage.removeItem(CUSTOMER_LOGIN_STORAGE_KEY)
}
