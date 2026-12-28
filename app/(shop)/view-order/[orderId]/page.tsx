'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, CheckCircle, Download, Printer } from 'lucide-react'
import { Button } from '@/components/ui/shop-button'
import { API_URL, IMAGE_URL } from '@/config'
import { useLanguage } from '@/context/language-context'
import { getCurrencySymbol } from '@/lib/shop/currency'

interface OrderAddress {
  fname?: string
  lname?: string
  company?: string
  address_1?: string
  address_2?: string
  address_3?: string
  address_4?: string
  city?: string
  state?: string
  postal?: string
  country?: string
  phone?: string
  email?: string
}

interface OrderItem {
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  module_unit_price: number
  product_image?: string
  modules: { id: string; name: string; unit_price: number; quantity: number }[]
}

interface Registration {
  id: number
  internal_id: string
  owner_id: string
  date_activated: string | null
  expires_at: string | null
  co2_calibration: string | null
  created_at: string
  firstname: string | null
  lastname: string | null
  owner_email: string | null
  user_type: string | null
}

interface AdditionalModule {
  id: number
  txn_id: string
  total_price: number
  quantity: number
  created_at: string
  modules: { id: string; name: string; module_enum: string }[]
}

interface Distributor {
  business_name: string | null
  address: string | null
  city: string | null
  telephone: string | null
  state: string | null
  country: string | null
}

interface Order {
  order_id: string
  order_status: string
  payment_status: string
  created: string
  shipping_address_info: string
  billing_address_info: string
  transaction_id: string
  product_total_price: number
  Shipping_fee: number
  discounted_amount: number
  coupon_code: string
  tax_amount: number
  total_amount: number
  shipping_method?: string
  delivery_date?: string | null
  items: OrderItem[]
  additional_modules: AdditionalModule[]
  registrations?: Registration[]
  transaction_body?: string
  distributor?: Distributor | null
}

const STATUS_COLORS: Record<string, string> = {
  completed:  'bg-green-100 text-green-700 border-green-200',
  paid:       'bg-green-100 text-green-700 border-green-200',
  pending:    'bg-yellow-100 text-yellow-700 border-yellow-200',
  processing: 'bg-blue-100 text-blue-700 border-blue-200',
  cancelled:  'bg-red-100 text-red-700 border-red-200',
}

function StatusBadge({ label }: { label?: string }) {
  const cls = STATUS_COLORS[(label || '').toLowerCase()] ?? 'bg-gray-100 text-gray-600 border-gray-200'
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize border ${cls}`}>
      {label || '—'}
    </span>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-widest text-black mb-3">
      {children}
    </p>
  )
}

function parseAddress(raw: string): OrderAddress {
  try { return JSON.parse(raw) || {} } catch { return {} }
}

function AddressLines({ addr }: { addr: OrderAddress }) {
  const f = (v?: string) => {
    const s = v == null ? '' : String(v).trim()
    return s.toLowerCase() === 'undefined' ? '' : s
  }
  const rows: [string, string][] = [
    ['Name',        [f(addr.fname), f(addr.lname)].filter(Boolean).join(' ')],
    ['Company',     f(addr.company)],
    ['Address 1',   f(addr.address_1)],
    ['Address 2',   f(addr.address_2)],
    ['Address 3',   f(addr.address_3)],
    ['Address 4',   f(addr.address_4)],
    ['City',        f(addr.city)],
    ['State',       f(addr.state)],
    ['Country',     f(addr.country)],
    ['Postal Code', f(addr.postal)],
  ]

  return (
    <div className="text-sm text-gray-700 space-y-0.5 leading-relaxed">
      {rows.filter(([, value]) => value).map(([label, value]) => (
        <p key={label}><strong className="text-gray-900">{label}:</strong> {value}</p>
      ))}
      <p><strong className="text-gray-900">Phone:</strong> {f(addr.phone) || '—'}</p>
      <p><strong className="text-gray-900">Email:</strong> {f(addr.email) || '—'}</p>
    </div>
  )
}

// The [orderId] segment here is a genuinely dynamic param — it identifies a
// specific placed order, not the (fixed) site/distributor id, so unlike the
// other shop routes it stays a real URL param instead of collapsing to the
// SHOP config constant.
export default function ViewOrderPage() {
  const params  = useParams()
  const router  = useRouter()
  const orderId = params?.orderId as string
  const { t } = useLanguage()

  const [order,   setOrder]   = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState<string | null>(null)
  const [downloading, setDownloading] = useState(false)
  const receiptRef = useRef<HTMLDivElement>(null)

  const handleDownload = async () => {
    if (!receiptRef.current || downloading) return
    setDownloading(true)
    try {
      // html2canvas-pro (not the plain html2canvas) — this site's Tailwind v4
      // theme is defined in oklch(), which stock html2canvas cannot parse.
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas-pro'),
        import('jspdf'),
      ])

      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
        // The product thumbnails come from an S3 bucket without CORS headers,
        // so html2canvas can't read their pixels — skip them rather than
        // letting one broken image fail the whole PDF.
        ignoreElements: (el) => el.hasAttribute('data-pdf-skip'),
      })
      const imgData = canvas.toDataURL('image/jpeg', 0.98)

      const pdfWidth = 595.28 // A4 width in pt
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      const doc = new jsPDF({
        unit: 'pt',
        format: [pdfWidth, pdfHeight],
        orientation: 'portrait',
      })
      doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight)

      const blob = doc.output('blob')
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `Order-BP${order?.order_id ?? orderId}.pdf`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('PDF download failed:', err)
      alert('Could not generate the PDF. Please try Print instead.')
    } finally {
      setDownloading(false)
    }
  }

  useEffect(() => {
    if (!orderId) return
    fetch(`${API_URL}/get/distributor/order/${orderId}`)
      .then(r => r.json())
      .then(data => {
        if (data.status) setOrder(data.item)
        else setError(data.message || 'Order not found')
      })
      .catch(() => setError('Failed to load order details'))
      .finally(() => setLoading(false))
  }, [orderId])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-brand border-t-transparent" />
    </div>
  )

  if (error || !order) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-4">
        <p className="text-red-500 text-lg">{error || 'Order not found'}</p>
        <Button variant="outline" className="cursor-pointer" onClick={() => router.push('/shopping')}>Go to Shop</Button>
      </div>
    </div>
  )

  const billing  = parseAddress(order.billing_address_info)
  const shipping = parseAddress(order.shipping_address_info)

  const orderDate = order.created
    ? new Date(order.created).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—'

  const expectedDeliveryDate = order.delivery_date
    ? new Date(order.delivery_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : null

  const parsedTransaction = (() => {
    try { return JSON.parse(order?.transaction_body || '{}') } catch { return {} }
  })()
  const currency_code = (
    parsedTransaction?.purchase_units?.[0]?.amount?.currency_code || // PayPal
    parsedTransaction?.amount?.currency ||                           // Mollie
    parsedTransaction?.currency ||                                   // Stripe
    'USD'
  ).toUpperCase()
  const hasDiscount   = Number(order.discounted_amount) > 0
  const hasTax        = Number(order.tax_amount)        > 0
  const hasShipping   = Number(order.Shipping_fee)      > 0
  const hasAddMods    = order.additional_modules?.length > 0
  const currencySymbol = getCurrencySymbol(currency_code)

  const distributor = order.distributor
  const distributorLocation = [distributor?.city, distributor?.state, distributor?.country]
    .filter(Boolean)
    .join(', ')

  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .receipt-card { box-shadow: none !important; border-radius: 0 !important; margin: 0 !important; }
        }
      `}</style>

      <div className="min-h-screen bg-gray-100 py-8 px-4">

        {/* Action bar */}
        <div className="relative max-w-4xl mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            onClick={() => router.push('/shopping')}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-black hover:border-purple-200 transition"
          >
            <ArrowLeft className="size-4" />
            Go to Shop
          </button>

          <div className="order-first w-full sm:order-none sm:w-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center justify-center gap-2">
            <CheckCircle className="size-6 text-green-600 flex-shrink-0" />
            <span className="font-bold text-green-600 whitespace-nowrap">
              {t('order_placed_successfully')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleDownload}
              disabled={downloading}
              className="cursor-pointer border-gray-300 text-gray-700 hover:bg-gray-50 gap-2 disabled:cursor-not-allowed"
            >
              <Download size={15} />
              {downloading ? 'Downloading...' : 'Download'}
            </Button>
            <Button
              onClick={() => window.print()}
              className="cursor-pointer bg-brand hover:bg-brand-dark text-white gap-2"
            >
              <Printer size={15} />
              Print
            </Button>
          </div>
        </div>

        {/* ── Receipt Card ── */}
        <div ref={receiptRef} className="shop-light max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden receipt-card">

          {/* Header bar */}
          <div className="bg-black px-8 py-5">
            <h1 className="text-xl font-bold text-white tracking-wide">Order Confirmation</h1>
            <p className="text-white text-sm mt-0.5">BP{order.order_id}</p>
          </div>

          <div className="px-8 py-8 space-y-8">

            {/* ── Thank you message ── */}
            <div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Thank you so much for your business. This confirms that we have received your order.
                Below you will find a summary of your purchase.
              </p>
            </div>

            {/* ── Order Details + Addresses (single box like email) ── */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 space-y-4">
              <SectionLabel>Order Details</SectionLabel>

              {/* Number, Date, Status */}
              <div className="text-sm text-gray-700 leading-relaxed">
                <p><strong>Order Number:</strong> BP{order.order_id}</p>
                <p><strong>Order Date:</strong> {orderDate}</p>
                {order.shipping_method && (
                  <p><strong>Shipping Method:</strong> {order.shipping_method}</p>
                )}
                {expectedDeliveryDate && (
                  <p><strong>Expected Delivery:</strong> {expectedDeliveryDate}</p>
                )}
                <div className="flex flex-wrap gap-4 mt-2">
                  <span>
                    <span className="text-gray-500 mr-1">Order Status:</span>
                    <StatusBadge label={order.order_status} />
                  </span>
                  <span>
                    <span className="text-gray-500 mr-1">Payment:</span>
                    <StatusBadge label={order.payment_status} />
                  </span>
                </div>
              </div>

              {/* Bill to / Ship to side by side */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-gray-200 rounded-lg overflow-hidden">
                <div className="p-4">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Bill to</p>
                  <AddressLines addr={billing} />
                </div>
                <div className="p-4 border-t sm:border-t-0 sm:border-l border-gray-200">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Ship to</p>
                  <AddressLines addr={shipping} />
                </div>
              </div>
            </div>

            {/* ── Items table ── */}
            <div>
              <SectionLabel>Items Ordered</SectionLabel>
              <div className="rounded-lg border border-gray-200 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-gray-600 font-semibold">Product</th>
                      <th className="px-4 py-3 text-center text-gray-600 font-semibold">Qty</th>
                      <th className="px-4 py-3 text-right text-gray-600 font-semibold">Unit Price</th>
                      <th className="px-4 py-3 text-right text-gray-600 font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {order.items.map((item, i) => {
                      // Product-only total (excludes modules, which get their own row
                      // and total below) — otherwise module cost would be counted twice:
                      // once baked into this row, once again on its own sub-row.
                      const lineTotal = Number(item.unit_price) * item.quantity
                      // Bundled/default modules come back with unit_price === 0 from the
                      // API — only billable modules get a price-break row here.
                      const billableModules = item.modules.filter(m => Number(m.unit_price) > 0)
                      return (
                        <Fragment key={i}>
                          <tr className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                {item.product_image && (
                                  <img
                                    src={`${IMAGE_URL}/${item.product_image}`}
                                    alt={item.product_name}
                                    data-pdf-skip
                                    className="w-11 h-11 object-contain rounded border border-gray-200 flex-shrink-0 bg-white"
                                    onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                                  />
                                )}
                                <div>
                                  <p className="font-medium text-gray-900">{item.product_name}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-center text-gray-700">{item.quantity}</td>
                            <td className="px-4 py-3 text-right text-gray-700">
                              {currencySymbol}{Number(item.unit_price).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-right font-semibold text-gray-900">
                              {currencySymbol}{lineTotal.toFixed(2)}
                            </td>
                          </tr>
                          {billableModules.map((m, mi) => (
                            <tr key={`${i}-mod-${mi}`} className="hover:bg-gray-50 transition-colors">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-11 flex-shrink-0" aria-hidden="true" />
                                  <p className="font-medium text-gray-900">{m.name}</p>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-center text-gray-700">{m.quantity}</td>
                              <td className="px-4 py-3 text-right text-gray-700">
                                {currencySymbol}{Number(m.unit_price).toFixed(2)}
                              </td>
                              <td className="px-4 py-3 text-right font-semibold text-gray-900">
                                {currencySymbol}{(Number(m.unit_price) * m.quantity).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </Fragment>
                      )
                    })}
                    {/* Subtotal row */}
                    <tr className="bg-gray-50">
                      <td colSpan={3} className="px-4 py-3 text-gray-600 font-medium">Product Total</td>
                      <td className="px-4 py-3 text-right font-semibold text-gray-900">
                        {currencySymbol}{Number(order.product_total_price || 0).toFixed(2)}
                      </td>
                    </tr>

                    {hasShipping && (
                      <tr>
                        <td colSpan={3} className="px-4 py-3 text-gray-600">Shipping Fee</td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">
                          {currencySymbol}{Number(order.Shipping_fee).toFixed(2)}
                        </td>
                      </tr>
                    )}
                    {hasTax && (
                      <tr>
                        <td colSpan={3} className="px-4 py-3 text-gray-600">Tax</td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-900">
                          {currencySymbol}{Number(order.tax_amount).toFixed(2)}
                        </td>
                      </tr>
                    )}
                       {hasDiscount && (
                      <tr className="text-green-600">
                        <td colSpan={3} className="px-4 py-3">
                          Discount{order.coupon_code ? ` (${order.coupon_code})` : ''}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold">
                          -{currencySymbol}{Number(order.discounted_amount).toFixed(2)}
                        </td>
                      </tr>
                    )}
                    <tr className="bg-black text-white">
                      <td colSpan={3} className="px-4 py-3 font-bold">Grand Total</td>
                      <td className="px-4 py-3 text-right font-bold">
                        {currencySymbol}{Number(order.total_amount || 0).toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── Additional Modules ── */}
            {hasAddMods && (
              <div>
                <SectionLabel>Additional Modules</SectionLabel>
                <div className="rounded-lg border border-gray-200 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-600 font-semibold">Modules</th>
                        <th className="px-4 py-3 text-center text-gray-600 font-semibold">Qty</th>
                        <th className="px-4 py-3 text-right text-gray-600 font-semibold">Total</th>
                        <th className="px-4 py-3 text-right text-gray-600 font-semibold">Added On</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {order.additional_modules.map((am, i) => (
                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 text-gray-700">
                            {am.modules.length > 0 ? am.modules.map(m => m.name).join(', ') : '—'}
                          </td>
                          <td className="px-4 py-3 text-center text-gray-700">{am.quantity}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-900">
                            {currencySymbol}{Number(am.total_price).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-400 text-xs">
                            {new Date(am.created_at).toLocaleDateString('en-US', {
                              year: 'numeric', month: 'short', day: 'numeric',
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── Transaction ID ── */}
            {order.transaction_id && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <SectionLabel>Payment Information</SectionLabel>
                <p className="text-sm">
                  <span className="text-gray-400">Transaction ID: </span>
                  <span className="font-medium text-gray-900 break-all">{order.transaction_id}</span>
                </p>
              </div>
            )}


            {/* ── Contact & Support ── */}
            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <SectionLabel>Contact Information</SectionLabel>
                <p className="text-sm text-gray-600 leading-relaxed">
                  If you have questions or concerns regarding your order, please email us
                  immediately at{' '}
                  <a href="mailto:admin@betterphysiology.com" className="text-blue-700 underline">
                    admin@betterphysiology.com
                  </a>.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <SectionLabel>Shipping Information</SectionLabel>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We will ship your order within 1-3 business days.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <SectionLabel>Tech Support</SectionLabel>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Consult AI support at{' '}
                  <a href="https://www.capno.us" className="text-blue-700 underline">
                    www.capno.us
                  </a>{' '}
                  and/or email us at{' '}
                  <a href="mailto:tech@betterphysiology.com" className="text-blue-700 underline">
                    tech@betterphysiology.com
                  </a>.
                </p>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <SectionLabel>Installation Issue</SectionLabel>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Call us immediately at{' '}
                  <a href="tel:+18008509795" className="text-blue-700 underline">
                    +1.800.850.9795
                  </a>.
                </p>
              </div>
            </div>

            {/* ── Sign-off ── */}
            <div className="border-t border-gray-200 pt-6 text-sm text-gray-600 leading-relaxed">
              <p className="mb-3">
                We created the website,{' '}
                <a href="https://www.capno.us" className="text-blue-700 underline">
                  www.capno.us
                </a>, just for you. Please take a close look at the services we provide.
              </p>
              <p className="mb-3">
                We look forward to serving you. We appreciate your business!
              </p>
              <p>
                <span className="block mb-3">Sincerely,</span>
                Customer Service<br />
                {distributor?.business_name && <><strong className="text-gray-800">{distributor.business_name}</strong><br /></>}
                {/* {distributor?.address && <>{distributor.address}<br /></>} */}
                {distributorLocation && <>{distributorLocation}<br /></>}
                {distributor?.telephone && <>Tel: {distributor.telephone}</>}
              </p>
            </div>

          </div>
        </div>

        {/* Bottom download / print buttons */}
        <div className="max-w-4xl mx-auto mt-5 flex items-center justify-center gap-2 no-print">
          <Button
            variant="outline"
            onClick={handleDownload}
            disabled={downloading}
            className="cursor-pointer border-gray-300 text-gray-700 hover:bg-gray-50 gap-2 disabled:cursor-not-allowed"
          >
            <Download size={15} />
            {downloading ? 'Downloading...' : 'Download'}
          </Button>
          <Button
            onClick={() => window.print()}
            className="cursor-pointer bg-brand hover:bg-brand-dark text-white gap-2"
          >
            <Printer size={15} />
            Print
          </Button>
        </div>

      </div>
    </>
  )
}
