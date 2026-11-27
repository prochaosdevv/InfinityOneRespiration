'use client'

import { useState, useEffect } from 'react'
import { X, Info } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { API_URL, SITE_ID, STATIC_PRICE } from '@/config'
import AddModulePaypal from './add-module-paypal'
import AddModuleStripePayment from './add-module-stripe-payment'
import { getCurrencySymbol } from '@/lib/shop/currency'
import ManagementWarningModal from './management-warning-modal'
import { getStoredCustomerLogin, setStoredCustomerLogin, clearStoredCustomerLogin } from '@/lib/shop/customer-login'

interface Module {
  id: string
  _id?: string
  name: string
  description?: string
  price?: number
  module_enum?: string
}

interface UpgradeLoginFlowProps {
  modules: Module[]
  onClose: () => void
  onLoginSuccess?: (data: any) => void
  onLogout?: () => void
}

export default function UpgradeLoginFlow({ modules, onClose, onLoginSuccess, onLogout }: UpgradeLoginFlowProps) {
  const [distributorDetail, setDistributorDetail] = useState<any>(null)
  const [modulePrice, setModulePrice] = useState<number>(STATIC_PRICE)

  // Step 1 state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Step 2 state
  const [loginData, setLoginData] = useState<any>(null)
  const [ownedIds, setOwnedIds] = useState<string[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [infoModule, setInfoModule] = useState<Module | null>(null)
  const [managementWarning, setManagementWarning] = useState(false)

  useEffect(() => {
    if (!SITE_ID) return
    fetch(`${API_URL}/get/distributer/by/site/${SITE_ID}`)
      .then((r) => r.json())
      .then((d) => { if (d?.status) setDistributorDetail(d.data) })
      .catch(() => {})
  }, [])

  // Restore a previously persisted login so reopening this modal (or coming
  // back to the page) skips straight past the email/password step.
  useEffect(() => {
    const saved = getStoredCustomerLogin()
    if (!saved) return
    const ids: string[] = []
    for (const device of saved.devices || []) {
      for (const mod of device.modules || []) {
        const id = String(mod._id || mod.id)
        if (!ids.includes(id)) ids.push(id)
      }
    }
    setOwnedIds(ids)
    setLoginData(saved)
  }, [])

  useEffect(() => {
    if (!SITE_ID) return
    fetch(`${API_URL}/distributor/pricing/status?product_id=135&site_id=${SITE_ID}`)
      .then((r) => r.json())
      .then((d) => { if (d?.data?.price) setModulePrice(d.data.price) })
      .catch(() => {})
  }, [])

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/capnogo/customer-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!data.success) {
        setError(data.message || 'Something went wrong')
        return
      }
      const ids: string[] = []
      for (const device of data.devices || []) {
        for (const mod of device.modules || []) {
          const id = String(mod._id || mod.id)
          if (!ids.includes(id)) ids.push(id)
        }
      }
      setOwnedIds(ids)
      setLoginData(data)
      setStoredCustomerLogin(data)
      onLoginSuccess?.(data)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    clearStoredCustomerLogin()
    setLoginData(null)
    setOwnedIds([])
    setSelectedIds([])
    setEmail('')
    setPassword('')
    onLogout?.()
  }

  const toggleModule = (mId: string) => {
    setSelectedIds((prev) =>
      prev.includes(mId) ? prev.filter((id) => id !== mId) : [...prev, mId]
    )
  }

  const getModuleId = (m: Module) => String(m._id || m.id)

  // Modules the user is newly selecting (not already owned)
  const additionalSelected = modules.filter(
    (m) => selectedIds.includes(getModuleId(m)) && !ownedIds.includes(getModuleId(m))
  )

  const firstDevice = loginData?.devices?.[0]
  const quantity = Number(firstDevice?.quantity || 1)
  const additionalTotal = additionalSelected.length * modulePrice * quantity

  const billingAddress = firstDevice?.billing_address || {}
  const shippingAddress = firstDevice?.shipping_address || billingAddress

  return (
    <>
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full shadow-xl flex flex-col max-h-[90vh]"
        style={{ maxWidth: loginData ? '700px' : '384px' }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* ── Step 1: Login ── */}
        {!loginData && (
          <>
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-bold text-gray-900">Customer Login</h2>
              <button onClick={onClose} className="cursor-pointer text-gray-400 hover:text-gray-600 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-6 pb-6 pt-2">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-brand transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm outline-none focus:border-brand transition-colors"
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">{error}</p>
                )}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer flex-1 border border-gray-300 text-gray-700 text-sm font-semibold px-3 py-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer flex-1 bg-brand text-white text-sm font-semibold px-3 py-2 rounded-md hover:bg-brand-dark disabled:opacity-50 transition-colors"
                  >
                    {loading ? '...' : 'Continue'}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}

        {/* ── Step 2: Module Selector ── */}
        {loginData && (
          <>
            {/* Sticky header */}
            <div className="flex justify-between items-start p-5 border-b sticky top-0 bg-white rounded-t-2xl z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Choose Modules</h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  {loginData.user?.firstname} {loginData.user?.lastname}
                  {' · '}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="cursor-pointer text-blue-500 hover:text-blue-600 underline-offset-2 hover:underline"
                  >
                    Log out
                  </button>
                </p>
                <p className="text-sm text-brand font-medium mt-0.5">
                  Each additional module: {getCurrencySymbol(distributorDetail?.selected_currency)}{modulePrice}
                </p>
              </div>
              <button onClick={onClose} className="cursor-pointer text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Module grid */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {modules.map((module) => {
                  const mId = getModuleId(module)
                  const isOwned = ownedIds.includes(mId)
                  const isSelected = selectedIds.includes(mId)

                  return (
                    <label
                      key={mId}
                      className={`flex items-start gap-3 p-3 border rounded-xl transition ${
                        isOwned
                          ? 'bg-gray-50 border-gray-200 cursor-not-allowed'
                          : 'cursor-pointer border-gray-200 hover:border-brand/40 hover:bg-gray-50'
                      }`}
                    >
                      <Checkbox
                        checked={isOwned || isSelected}
                        disabled={isOwned}
                        onCheckedChange={() => {
                          if (isOwned) return
                          const isGroupOrTrainer = module.module_enum === 'GROUP_MODULE' || module.module_enum === 'TRAINER_MODULE'
                          // Guard: Group/Trainer require Management to be active first
                          if (isGroupOrTrainer && !isSelected) {
                            const mgmt = modules.find((m) => m.module_enum === 'MANAGEMENT_MODULE')
                            const mgmtId = mgmt ? getModuleId(mgmt) : undefined
                            const mgmtActive = mgmtId ? (ownedIds.includes(mgmtId) || selectedIds.includes(mgmtId)) : false
                            if (!mgmtActive) {
                              setManagementWarning(true)
                              return
                            }
                          }
                          // Cascade: removing Management also removes Group & Trainer from local selection
                          if (module.module_enum === 'MANAGEMENT_MODULE' && isSelected) {
                            const dependentIds = modules
                              .filter((m) => m.module_enum === 'GROUP_MODULE' || m.module_enum === 'TRAINER_MODULE')
                              .map(getModuleId)
                            setSelectedIds((prev) => prev.filter((id) => id !== mId && !dependentIds.includes(id)))
                            return
                          }
                          toggleModule(mId)
                        }}
                        className="mt-1"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900 text-sm">{module.name}</span>
                          {module.description && (
                            <button
                              type="button"
                              onClick={(e) => { e.preventDefault(); setInfoModule(module) }}
                              className="text-gray-400 hover:text-brand transition-colors flex-shrink-0"
                            >
                              <Info className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </label>
                  )
                })}
              </div>

              {/* Pricing summary */}
              <div className="mt-6 pt-4 border-t space-y-3">
                {additionalSelected.length > 0 && (
                  <>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{additionalSelected.length} module{additionalSelected.length !== 1 ? 's' : ''} × ${modulePrice.toLocaleString()}</span>
                      <span className="font-medium">${(additionalSelected.length * modulePrice).toLocaleString()}</span>
                    </div>
                    {quantity > 1 && (
                      <div className="flex justify-between items-center text-sm text-gray-600">
                        <span>× Qty {quantity}</span>
                        <span className="font-medium">{getCurrencySymbol(distributorDetail?.selected_currency)}{additionalTotal.toLocaleString()}</span>
                      </div>
                    )}
                  </>
                )}
                <div className="flex justify-between items-center text-xl font-bold text-brand pt-2 border-t">
                  <span>Total:</span>
                  <span>{getCurrencySymbol(distributorDetail?.selected_currency)}{additionalTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Payment — only shown when additional modules selected */}
              {additionalTotal > 0 ? (
                <div className="mt-4">
                  {distributorDetail?.payment_gateway === 'stripe' ? (
                    <AddModuleStripePayment
                      orderId={firstDevice?.order_id}
                      moduleIds={additionalSelected.map((m) => getModuleId(m))}
                      totalPrice={additionalTotal}
                      billingAddress={billingAddress}
                      distributorDetail={distributorDetail}
                    />
                  ) : (
                    <AddModulePaypal
                      orderId={firstDevice?.order_id}
                      moduleIds={additionalSelected.map((m) => getModuleId(m))}
                      totalPrice={additionalTotal}
                      billingAddress={billingAddress}
                      shippingAddress={shippingAddress}
                      distributorDetail={distributorDetail}
                    />
                  )}
                </div>
              ) : (
                <p className="text-sm text-center text-gray-400 mt-4 py-2">
                  Select additional modules above to proceed with payment
                </p>
              )}
            </div>

            {/* Sticky footer */}
            <div className="flex gap-3 p-5 border-t bg-white rounded-b-2xl sticky bottom-0">
              <button
                onClick={onClose}
                className="cursor-pointer flex-1 border border-gray-300 text-gray-700 text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>

      {/* Info modal */}
      {infoModule && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4"
          onClick={() => setInfoModule(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-bold text-gray-900">{infoModule.name}</h3>
              <button onClick={() => setInfoModule(null)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{infoModule.description}</p>
          </div>
        </div>
      )}
    </div>

    <ManagementWarningModal open={managementWarning} onClose={() => setManagementWarning(false)} />
    </>
  )
}
