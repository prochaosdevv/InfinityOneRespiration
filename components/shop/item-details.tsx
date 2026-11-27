'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { API_URL } from '@/config'
import { useCart } from '@/context/cart-context'
import { useLanguage } from '@/context/language-context'
import { getCurrencySymbol } from '@/lib/shop/currency'


interface ItemDetailsProps {
  item: any
}

export default function ItemDetails({
  item,
}: ItemDetailsProps) {
  const { distributorDetail } = useCart()
  const { t } = useLanguage()
  const [productData, setProductData] =
    useState<any>(null)

  const [allModules, setAllModules] =
    useState<any[]>([])

  const getProductData = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/get/product/by/${item.product_id}`
      )

      if (res.status === 200) {
        setProductData(
          res.data.data?.[0]
        )
      }
    } catch (err) {
      console.log(
        'Error fetching product:',
        err
      )
    }
  }

  const fetchAllModules = async () => {
    try {
      const res = await fetch(
        `${API_URL}/get/all/modules`
      )
      const data = await res.json()
      setAllModules(
        data?.modules || data?.data || data || []
      )
    } catch (err) {
      console.log('Modules Error', err)
    }
  }

  useEffect(() => {
    if (item?.product_id) {
      getProductData()
    }
    fetchAllModules()
  }, [item?.product_id])

  // System products that bundle a curated set of modules by module_enum,
  // independent of (and taking priority over) the product's own module_id
  // column — ported from shopping-cart-new.tsx's renderModuleRow so this
  // page can't disagree with the shopping cart about what's included.
  const ADVANCED_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE']
  const PROFESSIONAL_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CELL_PHONE_MODULE', 'PRACTICUMS_MODULE', 'CLIENTS_MODULE', 'MANAGEMENT_MODULE', 'TRAINER_MODULE', 'HRV_MODULE']
  const GROUP_SYSTEM_MODULE_ENUMS = ['ADVANCED_FEATURES_MODULE', 'CLIENTS_MODULE', 'GROUP_MODULE', 'MANAGEMENT_MODULE']

  const getModuleSegregation = () => {
    if (!item?.moduleIds) {
      return { includedNames: [], addonNames: [], addonPricePerUnit: 0, isSegregated: false }
    }

    const productId = String(item.product_id)
    const moduleIds = (item.moduleIds as string).split(',').filter(Boolean).map((s) => s.trim())
    const qty = Number(item.quantity || 1)
    const addonPricePerUnit = Math.max(
      0,
      Number(item.total_price || 0) / qty - Number(item.unit_price || 0)
    )

    const resolveModule = (id: string) =>
      allModules.find((m: any) => String(m._id || m.id) === String(id))

    // Basic and Reports are bundled with every system, regardless of product.
    const isAlwaysIncluded = (name: string) => {
      const n = name.toLowerCase().replace(/\s+/g, '')
      return n.includes('basic') || n.includes('report')
    }

    // A module is "included" when Basic/Reports, when it's part of the curated
    // enum set for this System product, or — for other products — when it's
    // listed in the product's own module_id. Everything else is an add-on.
    const bundledIds = productData?.module_id
      ? String(productData.module_id).split(',').map((s: string) => s.trim())
      : []

    const isIncluded = (mod: any) => {
      if (isAlwaysIncluded(mod?.name || '')) return true
      if (productId === '133') return PROFESSIONAL_MODULE_ENUMS.includes(mod?.module_enum || '')
      if (productId === '134') return GROUP_SYSTEM_MODULE_ENUMS.includes(mod?.module_enum || '')
      if (productId === '132') return ADVANCED_MODULE_ENUMS.includes(mod?.module_enum || '')
      return bundledIds.includes(String(mod?._id || mod?.id))
    }

    const includedNames: string[] = []
    const addonNames: string[] = []
    moduleIds.forEach((id) => {
      const mod = resolveModule(id)
      const name = mod?.name || id
      if (isIncluded(mod)) {
        includedNames.push(name)
      } else {
        addonNames.push(name)
      }
    })

    return { includedNames, addonNames, addonPricePerUnit, isSegregated: true }
  }

  const { includedNames, addonNames, addonPricePerUnit, isSegregated } = getModuleSegregation()

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <h4 className="text-[16px] sm:text-[18px] font-semibold text-black leading-[30px]">
          {productData?.name || item?.name}{' '}
          <em className="not-italic font-medium">
            ({t('quantity')}: {item?.quantity})
          </em>
        </h4>

        {item?.moduleIds && (
          isSegregated ? (
            <div className="mt-2 space-y-2">
              {includedNames.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    {t('included_modules')}
                  </p>
                  <div className="pl-2 space-y-0.5">
                    {includedNames.map((name, idx) => (
                      <p key={idx} className="text-[12px] sm:text-[13px] text-gray-500">
                        • {name}{' '}
                      </p>
                    ))}
                  </div>
                </div>
              )}
              {addonNames.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
                    {t('addon_modules')}
                    {addonPricePerUnit > 0 && (
                      <span className="ml-1 normal-case text-brand font-semibold">
                        (+{getCurrencySymbol(distributorDetail?.selected_currency)}{addonPricePerUnit.toFixed(2)})
                      </span>
                    )}
                  </p>
                  <div className="pl-2 space-y-0.5">
                    {addonNames.map((name, idx) => (
                      <p key={idx} className="text-[12px] sm:text-[13px] text-gray-500">
                        • {name}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="pl-5 mt-1 space-y-1">
              {(item.moduleNames as string)
                .split(',')
                .map((moduleName: string, idx: number) => (
                  <p
                    key={idx}
                    className="list-item list-disc text-[12px] sm:text-[14px] text-gray-500"
                  >
                    {moduleName.trim()}
                  </p>
                ))}
            </div>
          )
        )}
      </div>

      <p className="text-[16px] sm:text-[18px] font-semibold text-black whitespace-nowrap">
        {getCurrencySymbol(distributorDetail?.selected_currency)}{' '}
        {Number(
          item?.total_price || 0
        ).toFixed(2)}
      </p>
    </div>
  )
}
