"use client";

import { CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/language-context";

export function SuccessContent() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 text-center shadow-xl">
        <CheckCircle className="mx-auto mb-5 h-20 w-20 text-green-500" />

        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          {t('order_placed_successfully')}
        </h1>

        <p className="mb-6 text-gray-600">
          {t('thank_you')} <br />
          {t('order_success_message')}
        </p>

        <button
          onClick={() => router.push('/shopping')}
          className="w-full rounded-xl bg-black py-3 font-medium text-white transition hover:opacity-90"
        >
          {t('continue_shopping')}
        </button>
      </div>
    </div>
  );
}
