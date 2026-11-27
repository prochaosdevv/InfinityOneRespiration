'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/shop-button'
import { Checkbox } from '@/components/ui/checkbox'
import { X, Info } from 'lucide-react'
import { useLanguage } from '@/context/language-context'
import { API_URL, SITE_ID, STATIC_PRICE } from '@/config'

interface Module {
  id: string
  _id?: string
  name: string
  description?: string
  module_enum?: string
  price?: number
}

interface Product {
  id: string
  _id?: string
  name: string
  price: number
}

interface ModuleSelectorProps {
  product: Product
  availableModules: Module[]
  quantity?: number
  onConfirm: (modules: Module[]) => void
  onCancel: () => void
  loadingModules: boolean
}

export default function ModuleSelector({
  loadingModules,
  product,
  availableModules,
  quantity = 1,
  onConfirm,
  onCancel,
}: ModuleSelectorProps) {
  const { t } = useLanguage()
  const [selectedModules, setSelectedModules] = useState<string[]>([])
  const [infoModule, setInfoModule] = useState<Module | null>(null)

  // product 132 = advanced
  // product 133 = professional

  const advancedModuleEnums = [
    'ADVANCED_FEATURES_MODULE',
    'CELL_PHONE_MODULE',
    'PRACTICUMS_MODULE',
    'CLIENTS_MODULE',
  ]

  useEffect(() => {
    if (availableModules.length > 0) {
      // PROFESSIONAL
      if (product.id == '133') {
        setSelectedModules(
          availableModules.map(
            (m) => m._id || m.id
          )
        )
      }

      // ADVANCED
      else if (product.id == '132') {
        const defaultModules =
          availableModules
            .filter((m) =>
              advancedModuleEnums.includes(
                m.module_enum || ''
              )
            )
            .map((m) => m._id || m.id)

        setSelectedModules(defaultModules)
      }
    }
  }, [availableModules, product.id])

  const getModuleId = (module: Module) => {
    return module._id || module.id
  }

  const isEsport = (module: Module) =>
    module.name.toLowerCase().replace(/[-\s]/g, '').includes('esport')

  const isDisabled = (module: Module) => {
    return (
      isEsport(module) ||
      product.id == '133' ||
      (product.id == '132' &&
        advancedModuleEnums.includes(
          module.module_enum || ''
        ))
    )
  }

  const toggleModule = (moduleId: string) => {
    const alreadySelected =
      selectedModules.includes(moduleId)

    if (alreadySelected) {
      setSelectedModules(
        selectedModules.filter(
          (id) => id !== moduleId
        )
      )
    } else {
      setSelectedModules([
        ...selectedModules,
        moduleId,
      ])
    }
  }
  const [modulePrice, setModulePrice] = useState<number>(STATIC_PRICE);

  const fetchPricesFromAPI = async () => {
    try {
      const response = await fetch(
        `${API_URL}/distributor/pricing/status?product_id=135&site_id=${SITE_ID}`
      );

      const data = await response.json();

      if (data?.data?.price) {
        setModulePrice(data?.data?.price);
      }
    } catch (error) {
      console.error("Error fetching prices from API:", error);
    }
  };

  useEffect(() => {
    if (SITE_ID) {
      fetchPricesFromAPI();
    }
  }, []);

  const getModulePrice = (module: Module) => {
    return modulePrice;
  };

  const getSelectedModules = () => {
    return availableModules.filter((m) =>
      selectedModules.includes(
        getModuleId(m)
      )
    )
  }

  // modules already included in product price
  const getPreSelectedModuleIds = () => {
    // PROFESSIONAL
    if (product.id == '133') {
      return availableModules.map(
        (m) => m._id || m.id
      )
    }

    // ADVANCED
    if (product.id == '132') {
      return availableModules
        .filter((m) =>
          advancedModuleEnums.includes(
            m.module_enum || ''
          )
        )
        .map((m) => m._id || m.id)
    }

    return []
  }

  const getModulesTotal = () => {
    const preSelectedIds =
      getPreSelectedModuleIds()

    return getSelectedModules().reduce(
      (sum, module) => {
        const moduleId =
          getModuleId(module)

        // already included in product price
        if (
          preSelectedIds.includes(moduleId)
        ) {
          return sum
        }

        return (
          sum + getModulePrice(module)
        )
      },
      0
    )
  }

  const calculateTotal = () => {
    return (
      (product.price +
        getModulesTotal()) *
      quantity
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-xl max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white rounded-t-2xl z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
            {t('choose_modules')}
          </h2>
          <p className="text-sm text-brand font-medium">
            {t('each_module_price')} ${modulePrice}
          </p>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6 cursor-pointer" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loadingModules ? (
            <div className="text-center py-10 text-gray-500">
              {t('loading_modules')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableModules.map((module) => {
                const moduleId = getModuleId(module)
                const includedInPrice = getPreSelectedModuleIds().includes(moduleId)

                return (
                  <label
                    key={moduleId}
                    className={`flex items-start gap-3 p-3 border rounded-xl transition ${
                      isDisabled(module)
                        ? 'bg-gray-50 border-gray-200 cursor-not-allowed'
                        : 'cursor-pointer border-gray-200 hover:border-brand/40 hover:bg-gray-50'
                    }`}
                  >
                    <Checkbox
                      checked={selectedModules.includes(moduleId)}
                      disabled={isDisabled(module)}
                      onCheckedChange={() => toggleModule(moduleId)}
                      className="mt-1"
                    />

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-medium text-gray-900">
                          {module.name}  {isEsport(module) && (
                        <span className="text-xs text-gray-400 mt-0.5">
                          ({t('note_available_oct_2026')})
                        </span>
                      )}
                        </div>

                        {module.description && (
                          <button
                            type="button"
                            onClick={(e) => { e.preventDefault(); setInfoModule(module) }}
                            className="text-gray-400 hover:text-brand transition-colors"
                          >
                            <Info className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      {includedInPrice && (
                        <div className="text-sm text-brand mt-1 font-medium">
                          {t('included')}
                        </div>
                      )}

                    </div>
                  </label>
                )
              })}
            </div>
          )}

          {/* Pricing */}
          <div className="mt-6 pt-4 border-t space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">
                {t('base_price')}
              </span>

              <span className="font-semibold">
                ${product.price}
              </span>
            </div>

            {getModulesTotal() > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-700">
                  {t('extra_modules')}
                </span>

                <span className="font-semibold">
                  +${getModulesTotal()}
                </span>
              </div>
            )}

            <div className="flex justify-between items-center text-xl font-bold text-brand pt-2 border-t">
              <span>{t('total')}:</span>

              <span>
                ${calculateTotal()}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-5 border-t bg-white rounded-b-2xl sticky bottom-0">
          <Button
            onClick={onCancel}
            variant="outline"
            className="flex-1 cursor-pointer"
          >
            {t('cancel')}
          </Button>

          <Button
            onClick={() =>
              onConfirm(
                getSelectedModules()
              )
            }
            className="flex-1 bg-brand hover:bg-brand-dark cursor-pointer"
          >
            {t('add_to_cart')}
          </Button>
        </div>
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
              <button onClick={() => setInfoModule(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5 cursor-pointer" />
              </button>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{infoModule.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}
