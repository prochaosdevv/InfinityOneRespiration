'use client'

import { useState, useEffect, useMemo, useRef } from 'react'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { Button } from '@/components/ui/shop-button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { API_URL, SITE_ID } from '@/config'
import OrderSummary from './order-summary'
import Paypal from './paypal'
import StripePayment from './stripe-payment'
import MolliePayment from './mollie-payment'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { clearStoredCustomerLogin, getStoredCustomerLogin } from '@/lib/shop/customer-login'

function SearchableSelect<T>({
  options,
  value,
  onChange,
  placeholder,
  getLabel,
  getValue,
  disabled,
}: {
  options: T[]
  value: string
  onChange: (item: T | null) => void
  placeholder: string
  getLabel: (item: T) => string
  getValue: (item: T) => string
  disabled?: boolean
}) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef<HTMLDivElement>(null)


  const filtered = options.filter(item =>
    getLabel(item).toLowerCase().includes(search.toLowerCase()) ||
    getValue(item).toLowerCase().includes(search.toLowerCase())
  )

  const selected = options.find(item => getValue(item) === value)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  return (
    <div ref={ref} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        onClick={() => { setOpen(o => !o); setSearch('') }}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-left text-sm bg-white flex justify-between items-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className={selected ? 'text-gray-900' : 'text-gray-400'}>
          {selected ? getLabel(selected) : placeholder}
        </span>
        <span className="text-gray-400 text-xs">▾</span>
      </button>
      {open && (
        <div className="absolute z-50 w-full bg-white border border-gray-200 rounded-md shadow-lg mt-1">
          <div className="p-2 border-b border-gray-100">
            <input
              autoFocus
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('search')}
              className="w-full border border-gray-200 rounded px-2 py-1 text-sm outline-none focus:border-gray-400"
            />
          </div>
          <ul className="max-h-48 overflow-y-auto">
            <li
              className="px-3 py-2 text-sm text-gray-400 cursor-pointer hover:bg-gray-50"
              onMouseDown={() => { onChange(null); setOpen(false); setSearch('') }}
            >
              {placeholder}
            </li>
            {filtered.map(item => (
              <li
                key={getValue(item)}
                className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-50 ${getValue(item) === value ? 'bg-gray-100 font-medium' : ''}`}
                onMouseDown={() => { onChange(item); setOpen(false); setSearch('') }}
              >
                {getLabel(item)}
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-gray-400">{t('no_results')}</li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}

interface CheckoutProps {
  onPlaceOrder: (data: any) => void
  onBack: () => void
}

interface ApiCountry {
  id: number
  code: string
  name: string
}

interface ApiState {
  id: number
  name: string
  country_id: number
}

// The /states API only returns full names (no abbreviation column), but
// distributor tax_settings are keyed by 2-letter US state codes, so we map
// back to a code for tax matching and for payment gateways that expect one.
const US_STATE_NAME_TO_CODE: Record<string, string> = {
  'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA',
  'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE', 'District of Columbia': 'DC',
  'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL',
  'Indiana': 'IN', 'Iowa': 'IA', 'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA',
  'Maine': 'ME', 'Maryland': 'MD', 'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN',
  'Mississippi': 'MS', 'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV',
  'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY',
  'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK', 'Oregon': 'OR',
  'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD',
  'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT', 'Virginia': 'VA',
  'Washington': 'WA', 'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY',
}

const getStateCode = (state: ApiState | null): string | undefined =>
  state ? (US_STATE_NAME_TO_CODE[state.name] ?? state.name) : undefined

const countryCodeToFlag = (code?: string) => {
  if (!code || code.length !== 2) return ''
  return String.fromCodePoint(...[...code.toUpperCase()].map(ch => 127397 + ch.charCodeAt(0)))
}

const EMPTY_ADDRESS = {
  fname: '',
  lname: '',
  company: '',
  address_1: '',
  address_2: '',
  address_3: '',
  address_4: '',
  city: '',
  postal: '',
  phone: '',
  email: '',
}

export default function Checkout({ onPlaceOrder, onBack }: CheckoutProps) {
  const { items } = useCart()
  const { t } = useLanguage()

  // Fixed single-site integration — the distributor/site id comes from
  // config, not a dynamic URL param.
  const md5Id = SITE_ID
  // Form state
  const [distributorDetail, setDistributorDetail] = useState<any>(null)

  const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false)
  const [countries, setCountries] = useState<ApiCountry[]>([])
  const [billingStates, setBillingStates] = useState<ApiState[]>([])
  const [shippingStates, setShippingStates] = useState<ApiState[]>([])
  const [selectedCountry, setSelectedCountry] = useState<ApiCountry | null>(null)
  const [selectedState, setSelectedState] = useState<ApiState | null>(null)
  const [selectedCountryShipping, setSelectedCountryShipping] = useState<ApiCountry | null>(null)
  const [selectedStateShipping, setSelectedStateShipping] = useState<ApiState | null>(null)

  // Order state
  const [loading, setLoading] = useState(false)
  const [next, setNext] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)
  const [shipping, setShipping] = useState<number | null>(null)
  const [itemTotalAmount, setItemTotalAmount] = useState<number | null>(null)
  const [totalAmount, setTotalAmount] = useState<number | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [checkout, setCheckout] = useState(false)

  // Discount state
  const [discountCode, setDiscountCode] = useState('')
  const [discountData, setDiscountData] = useState<any>(null)
  const [discountLoading, setDiscountLoading] = useState(false)
  const [discountError, setDiscountError] = useState<string | null>(null)

  // Billing form data
  const [billingData, setBillingData] = useState(EMPTY_ADDRESS)

  // Shipping form data (when different from billing)
  const [shippingData, setShippingData] = useState(EMPTY_ADDRESS)
  // Prefill billing/shipping from a persisted "existing customer" login
  // (set by UpgradeLoginFlow) so returning customers don't retype their address.
  const storedLoginRef = useRef(getStoredCustomerLogin())
  const billingPrefilledRef = useRef(false)
  const [prefilled, setPrefilled] = useState(false)

  useEffect(() => {
    const login = storedLoginRef.current
    if (!login || billingPrefilledRef.current) return
    const firstDevice = login.devices?.[0]
    const billing = firstDevice?.billing_address
    if (!billing) return

    billingPrefilledRef.current = true
    setPrefilled(true)

    setBillingData({
      fname: billing.fname || login.user?.firstname || '',
      lname: billing.lname || login.user?.lastname || '',
      company: billing.company || '',
      address_1: billing.address_1 || '',
      address_2: billing.address_2 || '',
      address_3: billing.address_3 || '',
      address_4: billing.address_4 || '',
      city: billing.city || '',
      postal: billing.postal || '',
      phone: billing.phone || '',
      email: billing.email || login.user?.email || '',
    })

    const shipping = firstDevice?.shipping_address
    if (shipping && shipping.address_1 && shipping.address_1 !== billing.address_1) {
      setShipToDifferentAddress(true)
      setShippingData({
        fname: shipping.fname || '',
        lname: shipping.lname || '',
        company: shipping.company || '',
        address_1: shipping.address_1 || '',
        address_2: shipping.address_2 || '',
        address_3: shipping.address_3 || '',
        address_4: shipping.address_4 || '',
        city: shipping.city || '',
        postal: shipping.postal || '',
        phone: shipping.phone || '',
        email: shipping.email || '',
      })
    }
  }, [])

  const clearSavedDetails = () => {
    clearStoredCustomerLogin()
    storedLoginRef.current = null
    setPrefilled(false)
    setBillingData(EMPTY_ADDRESS)
    setShippingData(EMPTY_ADDRESS)
    setShipToDifferentAddress(false)
    setSelectedCountry(null)
    setSelectedState(null)
    setSelectedCountryShipping(null)
    setSelectedStateShipping(null)
  }

  // Country/state selects populate asynchronously — match the stored
  // address in once each list has loaded.
  useEffect(() => {
    const login = storedLoginRef.current
    if (!login || countries.length === 0) return
    const firstDevice = login.devices?.[0]
    const billingCountry = firstDevice?.billing_address?.country
    if (billingCountry && !selectedCountry) {
      const match = countries.find(c => c.code === billingCountry)
      if (match) setSelectedCountry(match)
    }
    const shippingCountry = firstDevice?.shipping_address?.country
    if (shippingCountry && !selectedCountryShipping) {
      const match = countries.find(c => c.code === shippingCountry)
      if (match) setSelectedCountryShipping(match)
    }
  }, [countries])

  useEffect(() => {
    const login = storedLoginRef.current
    const billingState = login?.devices?.[0]?.billing_address?.state
    if (!billingState || billingStates.length === 0 || selectedState) return
    const match = billingStates.find(
      s => s.name === billingState || US_STATE_NAME_TO_CODE[s.name] === billingState
    )
    if (match) setSelectedState(match)
  }, [billingStates])

  useEffect(() => {
    const login = storedLoginRef.current
    const shippingState = login?.devices?.[0]?.shipping_address?.state
    if (!shippingState || shippingStates.length === 0 || selectedStateShipping) return
    const match = shippingStates.find(
      s => s.name === shippingState || US_STATE_NAME_TO_CODE[s.name] === shippingState
    )
    if (match) setSelectedStateShipping(match)
  }, [shippingStates])

  const calculateItemTotal = (
    item: any
  ) => {
    return Number(
      item?.total_price || 0
    )
  }

  const cartTotal = useMemo(() => {
    return items.reduce(
      (sum: number, item: any) =>
        sum +
        calculateItemTotal(item),
      0
    )
  }, [items])
  const subtotal = cartTotal.toFixed(2)

  const discountAmount = useMemo(() => {
    if (!discountData) return 0
    const appliesTo = discountData.applies_to || 'all'

    if (appliesTo === 'all') {
      const base = Number(itemTotalAmount ?? cartTotal ?? 0)
      if (discountData.type === 'percent') {
        return Number((base * Number(discountData.discount) / 100).toFixed(2))
      }
      return Number(discountData.discount || 0)
    }

    // Same rule as the API (DistributorConfirmShoppingCartOrder): "capnogo"
    // is taken off the system prices only (not CapnoSensor/Extended Warranty
    // or modules), "module" off the module prices only. A flat amount can't
    // exceed that part's total.
    const base = items.reduce((sum: number, item: any) => {
      const qty = Number(item?.quantity || 0)
      if (appliesTo === 'module') return sum + Number(item?.module_unit_price || 0) * qty
      if (['136', '137'].includes(String(item?.product_id))) return sum
      return sum + Number(item?.unit_price || 0) * qty
    }, 0)
    const amount = discountData.type === 'percent'
      ? base * Number(discountData.discount) / 100
      : Math.min(Number(discountData.discount || 0), base)
    return Number(amount.toFixed(2))
  }, [discountData, itemTotalAmount, cartTotal, items])

  // A valid code limited to CapnoGO devices or modules takes nothing off when
  // the cart has none of them — say so instead of silently showing no discount.
  const discountNotApplicableMessage =
    discountData && discountAmount === 0
      ? discountData.applies_to === 'module'
        ? 'This code applies to modules only — there are no paid modules in your cart.'
        : discountData.applies_to === 'capnogo'
          ? 'This code applies to CapnoGO devices only — there are none in your cart.'
          : null
      : null

  const clearDiscount = () => {
    setDiscountCode('')
    setDiscountData(null)
    setDiscountError(null)
  }

  const applyDiscount = async () => {
    if (!discountCode.trim()) return
    setDiscountLoading(true)
    setDiscountError(null)
    setDiscountData(null)
    try {
      const res = await fetch(`${API_URL}/distributor/discount/${md5Id}/code/${discountCode.trim()}`)
      const data = await res.json()
      if (data.status) {
        setDiscountData(data.data)
      } else {
        setDiscountError(data.message || t('invalid_discount_code'))
      }
    } catch {
      setDiscountError(t('failed_apply_discount'))
    } finally {
      setDiscountLoading(false)
    }
  }

  // Map numeric country IDs (from DB) to ISO codes using the fetched country list
  const normalizeTaxCountry = (tc: any): string => {
    if (!tc) return ''
    const s = String(tc)
    if (s === 'OTHER') return 'OTHER'
    const match = countries.find(c => String(c.id) === s)
    return match ? match.code : s
  }

  const taxAmount = useMemo(() => {
    if (!distributorDetail?.tax_country || !distributorDetail?.tax_settings) return 0

    const shippingCountry = shipToDifferentAddress
      ? selectedCountryShipping?.code
      : selectedCountry?.code

    const shippingState = shipToDifferentAddress
      ? getStateCode(selectedStateShipping)
      : getStateCode(selectedState)

    if (!shippingCountry) return 0

    let taxSettings: Array<{ code: string; tax: number }> = []
    try {
      taxSettings = JSON.parse(distributorDetail.tax_settings)
    } catch {
      return 0
    }

    const taxCountry = normalizeTaxCountry(distributorDetail.tax_country)
    const base = Number(itemTotalAmount ?? cartTotal ?? 0)

    // The distributor admin app only lets US-based distributors configure
    // per-state rates; every other distributor gets a single flat "OTHER"
    // rate (the "Global Tax Percentage") applied to every order, domestic
    // and international alike. tax_country is always the distributor's own
    // country id (never the literal 'OTHER'), so the mode is driven by
    // whether that country is the US, not by a sentinel value.
    if (taxCountry === 'US') {
      if (shippingCountry !== 'US') return 0
      const match = taxSettings.find(entry => entry.code === shippingState)
      if (!match) return 0
      return Number((base * match.tax / 100).toFixed(2))
    } else {
      const match = taxSettings.find(entry => entry.code === 'OTHER')
      if (!match) return 0
      return Number((base * match.tax / 100).toFixed(2))
    }
  }, [
    distributorDetail,
    countries,
    shipToDifferentAddress,
    selectedCountry,
    selectedState,
    selectedCountryShipping,
    selectedStateShipping,
    itemTotalAmount,
    cartTotal,
  ])

  const getCountryList = async () => {
    try {
      const response = await fetch(`${API_URL}/countries`)
      const data = await response.json()
      const raw: any[] = data?.countries || []
      // The /countries table stores columns as `sortname`/`Name` (not the
      // `code`/`name` this component expects) — and its US row uses the
      // irregular 3-letter "USA" instead of ISO "US", which tax lookups and
      // the payment gateways compare against literally. Normalize both here.
      const list: ApiCountry[] = raw.map((c) => {
        const code = c.code || c.sortname || ''
        return {
          id: c.id,
          code: code === 'USA' ? 'US' : code,
          name: c.name || c.Name || '',
        }
      })
      setCountries(
        [...list].sort((a, b) => {
          if (a.code === 'US') return -1
          if (b.code === 'US') return 1
          return a.name.localeCompare(b.name)
        })
      )
    } catch (error) {
      console.log('Error fetching countries:', error)
    }
  }

  const getStateList = async (countryId: number, setter: (states: ApiState[]) => void) => {
    try {
      const response = await fetch(`${API_URL}/states?country_id=${countryId}`)
      const data = await response.json()
      setter(data?.states || [])
    } catch (error) {
      console.log('Error fetching states:', error)
    }
  }

  useEffect(() => {
    getCountryList()
  }, [])

  useEffect(() => {
    if (selectedCountry?.id) {
      getStateList(selectedCountry.id, setBillingStates)
    } else {
      setBillingStates([])
    }
  }, [selectedCountry])

  useEffect(() => {
    if (selectedCountryShipping?.id) {
      getStateList(selectedCountryShipping.id, setShippingStates)
    } else {
      setShippingStates([])
    }
  }, [selectedCountryShipping])

  const handleBillingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setBillingData(prev => ({ ...prev, [name]: value }))
  }

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setShippingData(prev => ({ ...prev, [name]: value }))
  }

  // Address lines 2, 3 and 4 unlock only once the line before them is filled in.
  // A line that already has a value stays enabled so it can still be cleared.
  const isLineEnabled = (previous: string, current: string) =>
    Boolean(previous.trim() || current)

  // Build address info objects
  const billing_address_info = {
    fname: billingData.fname,
    lname: billingData.lname,
    company: billingData.company,
    country: selectedCountry?.code,
    state: getStateCode(selectedState),
    address_1: billingData.address_1,
    address_2: billingData.address_2,
    address_3: billingData.address_3,
    address_4: billingData.address_4,
    city: billingData.city,
    postal: billingData.postal,
    phone: billingData.phone,
    email: billingData.email,
  }

  const shipping_address_info = {
    fname: shippingData.fname,
    lname: shippingData.lname,
    company: shippingData.company,
    country: selectedCountryShipping?.code,
    state: getStateCode(selectedStateShipping),
    address_1: shippingData.address_1,
    address_2: shippingData.address_2,
    address_3: shippingData.address_3,
    address_4: shippingData.address_4,
    city: shippingData.city,
    postal: shippingData.postal,
    phone: shippingData.phone,
    email: shippingData.email,
  }

  const makeOrder = async () => {
    // Basic validation
    if (!billingData.fname || !billingData.lname || !billingData.address_1 ||
        !billingData.city || !billingData.postal || !billingData.phone ||
        !billingData.email || !selectedCountry ||
        // State is required only when the selected country has states to pick from
        (billingStates.length > 0 && !selectedState)) {
      setErrorText(t('required_billing_fields'))
      return
    }

    if (shipToDifferentAddress && (!shippingData.fname || !shippingData.lname ||
        !shippingData.address_1 || !shippingData.city || !selectedCountryShipping ||
        (shippingStates.length > 0 && !selectedStateShipping))) {
      setErrorText(t('required_shipping_fields'))
      return
    }

    // Address lines 2-4 are optional, but when filled they must not repeat an earlier line
    const hasDuplicateLines = (d: typeof billingData) => {
      const lines = [d.address_1, d.address_2, d.address_3, d.address_4]
        .map(l => (l || '').trim().toLowerCase())
        .filter(Boolean)
      return new Set(lines).size !== lines.length
    }
    if (hasDuplicateLines(billingData) || (shipToDifferentAddress && hasDuplicateLines(shippingData))) {
      setErrorText(t('duplicate_address_lines'))
      return
    }

    setLoading(true)
    setErrorText(null)

    try {
      const res = await fetch(`${API_URL}/distributor/shopping-cart/make-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: localStorage.getItem('user'),
          shipping_address_info: shipToDifferentAddress ? shipping_address_info : billing_address_info,
          billing_address_info,
          site_id: md5Id
        }),
      })

      const data = await res.json()

      if (data.status) {
        setLoading(false)
        setShipping(data.total_shippingRate)
        setOrderId(data.order_id)
        setItemTotalAmount(data.total_product_price)
        setTotalAmount(data.total_price_with_shipping)
        setErrorText(null)
        setNext(true)
      } else {
        setLoading(false)
        setErrorText(data.message)
      }
    } catch (err) {
      setLoading(false)
      setErrorText(t('execution_error'))
    }
  }

  const handleEdit = () => {
    setNext(false)
    setShipping(null)
    setTotalAmount(null)
    setItemTotalAmount(null)
    setErrorText(null)
    setCheckout(false)
  }

  const handleProceedToPayment = () => {
    setCheckout(true)
  }

  const handlePlaceOrder = () => {
    onPlaceOrder({
      orderId,
      billing_address_info,
      shipping_address_info: shipToDifferentAddress ? shipping_address_info : billing_address_info,
      totalAmount,
      shipping,
    })
  }
  const getDistributorDetail = async () => {
    try {
      const response = await fetch(
        `${API_URL}/get/distributer/by/site/${md5Id}`
      );

      const data = await response.json();

      if (data?.status) {
        setDistributorDetail(data.data);
      } else {
        console.log(data.message);
      }
    } catch (error) {
      console.log("Error fetching distributor details:", error);
    }
  };
  useEffect(() => {
    getDistributorDetail()
  }, [])
  const router = useRouter();

  return (
    <div className="site-container py-4">
      <button
          onClick={onBack}
          className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition mb-4"
        >
          <ArrowLeft className="size-4" />
          {t('back')}
        </button>
       <h2 className="text-4xl font-bold text-brand mb-8">{t('place_order')}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-8">

          {!next ? (
            <>
              {/* Billing Details Form */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-medium text-gray-900 mb-4 border-b border-gray-200 pb-4">
                  {t('billing_details')}
                </h3>

                {prefilled && (
                  <p className="mb-4 text-sm text-gray-600">
                    Filled in from your saved customer details.{' '}
                    <button
                      type="button"
                      onClick={clearSavedDetails}
                      className="cursor-pointer font-semibold text-brand underline underline-offset-2"
                    >
                      Not you? Clear details
                    </button>
                  </p>
                )}

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        name="fname"
                        value={billingData.fname}
                        onChange={handleBillingChange}
                        placeholder={t('first_name')}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Input
                        name="lname"
                        value={billingData.lname}
                        onChange={handleBillingChange}
                        placeholder={t('last_name')}
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        name="company"
                        value={billingData.company}
                        onChange={handleBillingChange}
                        placeholder={t('company_optional')}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <SearchableSelect
                        options={countries}
                        value={selectedCountry ? String(selectedCountry.id) : ''}
                        onChange={(country) => { setSelectedCountry(country); setSelectedState(null) }}
                        placeholder={t('select_country')}
                        getLabel={(c) => `${countryCodeToFlag(c.code)} ${c.name}`}
                        getValue={(c) => String(c.id)}
                      />
                    </div>
                  </div>

                  <Input
                    name="address_1"
                    value={billingData.address_1}
                    onChange={handleBillingChange}
                    placeholder={t('address_line_1')}
                    className="border-gray-300"
                  />

                  <Input
                    name="address_2"
                    value={billingData.address_2}
                    disabled={!isLineEnabled(billingData.address_1, billingData.address_2)}
                    onChange={handleBillingChange}
                    placeholder={t('address_line_2')}
                    className="border-gray-300"
                  />

                  <Input
                    name="address_3"
                    value={billingData.address_3}
                    disabled={!isLineEnabled(billingData.address_2, billingData.address_3)}
                    onChange={handleBillingChange}
                    placeholder={t('address_line_3')}
                    className="border-gray-300"
                  />

                  <Input
                    name="address_4"
                    value={billingData.address_4}
                    disabled={!isLineEnabled(billingData.address_3, billingData.address_4)}
                    onChange={handleBillingChange}
                    placeholder={t('address_line_4')}
                    className="border-gray-300"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        name="city"
                        value={billingData.city}
                        onChange={handleBillingChange}
                        placeholder={t('city_district')}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <SearchableSelect
                        options={billingStates}
                        value={selectedState ? String(selectedState.id) : ''}
                        onChange={(state) => setSelectedState(state)}
                        placeholder={t('state_province')}
                        getLabel={(s) => s.name}
                        getValue={(s) => String(s.id)}
                        disabled={!selectedCountry}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        name="postal"
                        value={billingData.postal}
                        onChange={handleBillingChange}
                        placeholder={t('postal_code')}
                        className="border-gray-300"
                      />
                    </div>
                    <div>
                      <Input
                        name="phone"
                        value={billingData.phone}
                        onChange={handleBillingChange}
                        placeholder={t('phone')}
                        className="border-gray-300"
                      />
                    </div>
                  </div>

                  <Input
                    name="email"
                    type="email"
                    value={billingData.email}
                    onChange={handleBillingChange}
                    placeholder={t('email')}
                    className="border-gray-300"
                  />
                </div>
              </div>

              {/* Ship to Different Address Checkbox */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center gap-2 border-b border-gray-200 pb-4 mb-4">
                  <Checkbox
                    id="different-address"
                    checked={shipToDifferentAddress}
                    onCheckedChange={(checked) => setShipToDifferentAddress(!!checked)}
                  />
                  <Label htmlFor="different-address" className="text-base font-medium text-gray-900 cursor-pointer">
                    {t('ship_different')}
                  </Label>
                </div>

                {shipToDifferentAddress && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name="fname"
                        value={shippingData.fname}
                        onChange={handleShippingChange}
                        placeholder={t('first_name')}
                        className="border-gray-300"
                      />
                      <Input
                        name="lname"
                        value={shippingData.lname}
                        onChange={handleShippingChange}
                        placeholder={t('last_name')}
                        className="border-gray-300"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name="company"
                        value={shippingData.company}
                        onChange={handleShippingChange}
                        placeholder={t('company_optional')}
                        className="border-gray-300"
                      />
                      <SearchableSelect
                        options={countries}
                        value={selectedCountryShipping ? String(selectedCountryShipping.id) : ''}
                        onChange={(country) => { setSelectedCountryShipping(country); setSelectedStateShipping(null) }}
                        placeholder={t('select_country')}
                        getLabel={(c) => `${countryCodeToFlag(c.code)} ${c.name}`}
                        getValue={(c) => String(c.id)}
                      />
                    </div>

                    <Input
                      name="address_1"
                      value={shippingData.address_1}
                      onChange={handleShippingChange}
                      placeholder={t('address_line_1')}
                      className="border-gray-300"
                    />

                    <Input
                      name="address_2"
                      value={shippingData.address_2}
                      disabled={!isLineEnabled(shippingData.address_1, shippingData.address_2)}
                      onChange={handleShippingChange}
                      placeholder={t('address_line_2')}
                      className="border-gray-300"
                    />

                    <Input
                      name="address_3"
                      value={shippingData.address_3}
                      disabled={!isLineEnabled(shippingData.address_2, shippingData.address_3)}
                      onChange={handleShippingChange}
                      placeholder={t('address_line_3')}
                      className="border-gray-300"
                    />

                    <Input
                      name="address_4"
                      value={shippingData.address_4}
                      disabled={!isLineEnabled(shippingData.address_3, shippingData.address_4)}
                      onChange={handleShippingChange}
                      placeholder={t('address_line_4')}
                      className="border-gray-300"
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name="city"
                        value={shippingData.city}
                        onChange={handleShippingChange}
                        placeholder={t('city_district')}
                        className="border-gray-300"
                      />
                      <SearchableSelect
                        options={shippingStates}
                        value={selectedStateShipping ? String(selectedStateShipping.id) : ''}
                        onChange={(state) => setSelectedStateShipping(state)}
                        placeholder={t('state_province')}
                        getLabel={(s) => s.name}
                        getValue={(s) => String(s.id)}
                        disabled={!selectedCountryShipping}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name="postal"
                        value={shippingData.postal}
                        onChange={handleShippingChange}
                        placeholder={t('postal_code')}
                        className="border-gray-300"
                      />
                      <Input
                        name="phone"
                        value={shippingData.phone}
                        onChange={handleShippingChange}
                        placeholder={t('phone')}
                        className="border-gray-300"
                      />
                    </div>

                    <Input
                      name="email"
                      type="email"
                      value={shippingData.email}
                      onChange={handleShippingChange}
                      placeholder={t('email')}
                      className="border-gray-300"
                    />
                  </div>
                )}
              </div>

              {/* Error Display */}
              {errorText && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {errorText}
                </div>
              )}

              {/* Next Button */}
              <Button
                onClick={makeOrder}
                disabled={loading}
                className="cursor-pointer w-40 bg-brand hover:bg-brand-dark text-white transition-colors"
              >
                {loading ? (
                  <span className="animate-spin">⏳</span>
                ) : (
                  t('next')
                )}
              </Button>
            </>
          ) : (
            <>
              {/* Billing Info Display */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-medium text-gray-900 border-b border-gray-200 pb-4 mb-4">
                  {t('billing_to')}
                </h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p>{t('first_name')}: {billing_address_info.fname}</p>
                  <p>{t('last_name')}: {billing_address_info.lname}</p>
                  {billing_address_info.company && <p>{t('company')}: {billing_address_info.company}</p>}
                  <p>{t('country')}: {billing_address_info.country}</p>
                  <p>{t('address_line_1')}: {billing_address_info.address_1}</p>
                  {billing_address_info.address_2 && <p>{t('address_line_2_label')}: {billing_address_info.address_2}</p>}
                  {billing_address_info.address_3 && <p>{t('address_line_3_label')}: {billing_address_info.address_3}</p>}
                  {billing_address_info.address_4 && <p>{t('address_line_4_label')}: {billing_address_info.address_4}</p>}
                  <p>{t('city_district')}: {billing_address_info.city}</p>
                  <p>{t('state_province')}: {billing_address_info.state}</p>
                  <p>{t('postal_code')}: {billing_address_info.postal}</p>
                  <p>{t('phone')}: {billing_address_info.phone}</p>
                  <p>{t('email')}: {billing_address_info.email}</p>
                </div>
              </div>

              {/* Shipping Info Display */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-medium text-gray-900 border-b border-gray-200 pb-4 mb-4">
                  {t('shipping_to')}
                </h3>
                {(() => {
                  const info = shipToDifferentAddress ? shipping_address_info : billing_address_info
                  return (
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <p>{t('first_name')}: {info.fname}</p>
                      <p>{t('last_name')}: {info.lname}</p>
                      {info.company && <p>{t('company')}: {info.company}</p>}
                      <p>{t('country')}: {info.country}</p>
                      <p>{t('address_line_1')}: {info.address_1}</p>
                      {info.address_2 && <p>{t('address_line_2_label')}: {info.address_2}</p>}
                      {info.address_3 && <p>{t('address_line_3_label')}: {info.address_3}</p>}
                      {info.address_4 && <p>{t('address_line_4_label')}: {info.address_4}</p>}
                      <p>{t('city_district')}: {info.city}</p>
                      <p>{t('state_province')}: {info.state}</p>
                      <p>{t('postal_code')}: {info.postal}</p>
                      <p>{t('phone')}: {info.phone}</p>
                      <p>{t('email')}: {info.email}</p>
                    </div>
                  )
                })()}
              </div>

              {/* Edit Button */}
              <Button
                onClick={handleEdit}
                variant="outline"
                className="w-32 border-gray-300 text-gray-900 hover:bg-gray-50 transition-colors"
              >
                ✏️ {t('edit')}
              </Button>

              {/* Error Display */}
              {errorText && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {errorText}
                </div>
              )}

              {/* Payment Options */}
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-base font-medium text-gray-900 border-b border-gray-200 pb-4 mb-4">
                  {t('payment_options')}
                </h3>

              {checkout && totalAmount && totalAmount > 0 ?
               (
  distributorDetail?.payment_gateway === 'stripe' ? (
    <StripePayment
      orderId={orderId}
      newAdd={shipToDifferentAddress}
      totalAmount={Number(totalAmount || 0)}
      itemTotalAmount={Number(itemTotalAmount || 0)}
      billing_address_info={billing_address_info}
      shipping_address_info={
        shipToDifferentAddress
          ? shipping_address_info
          : billing_address_info
      }
      shipping={Number(shipping || 0)}
      orderItems={items}
      shippingNew=""
      orderItemWithModulePrice={items}
      discountValue={discountAmount}
      code={discountData?.code || ''}
      distributorDetail={distributorDetail}
      taxAmount={taxAmount}
    />
  ) : distributorDetail?.payment_gateway==="mollie"?
  (
    <MolliePayment
    orderId={orderId}
    newAdd={shipToDifferentAddress}
    totalAmount={Number(totalAmount || 0)}
    itemTotalAmount={Number(itemTotalAmount || 0)}
    billing_address_info={billing_address_info}
    shipping_address_info={
      shipToDifferentAddress
        ? shipping_address_info
        : billing_address_info
    }
    shipping={Number(shipping || 0)}
    orderItems={items}
    shippingNew=""
    orderItemWithModulePrice={items}
    discountValue={discountAmount}
    code={discountData?.code || ''}
    distributorDetail={distributorDetail}
    taxAmount={taxAmount}
  />
  )
  : (
    <Paypal
      orderId={orderId}
      newAdd={shipToDifferentAddress}
      totalAmount={Number(totalAmount || 0)}
      itemTotalAmount={Number(itemTotalAmount || 0)}
      billing_address_info={billing_address_info}
      shipping_address_info={
        shipToDifferentAddress
          ? shipping_address_info
          : billing_address_info
      }
      shipping={Number(shipping || 0)}
      orderItems={items}
      shippingNew=""
      orderItemWithModulePrice={items}
      discountValue={discountAmount}
      code={discountData?.code || ''}
      distributorDetail={distributorDetail}
      taxAmount={taxAmount}
    />
  )


) : (
  <Button
    onClick={handleProceedToPayment}
    className="cursor-pointer bg-brand hover:bg-brand-dark text-white"
  >
    {t('proceed_to_payment')}
  </Button>
)}
              </div>
            </>
          )}
        </div>

        {/* Order Summary */}
        <OrderSummary
          items={items}
          subtotal={subtotal}
          shipping={shipping}
          shippingType={
            (() => {
              const country = shipToDifferentAddress ? selectedCountryShipping?.code : selectedCountry?.code
              return country === normalizeTaxCountry(distributorDetail?.country) ? 'Domestic' : 'International'
            })()
          }
          totalAmount={totalAmount}
          itemTotalAmount={itemTotalAmount}
          taxAmount={taxAmount}
          discountCode={discountCode}
          onDiscountCodeChange={setDiscountCode}
          onApplyDiscount={applyDiscount}
          discountLoading={discountLoading}
          discountError={discountError || discountNotApplicableMessage}
          discountAmount={discountAmount}
          appliedDiscountCode={discountData?.code}
          onClearDiscount={clearDiscount}
        />
      </div>
    </div>
  )
}
