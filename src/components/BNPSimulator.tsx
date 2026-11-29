import React, { useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Sparkles } from 'lucide-react';

interface BNPSimulatorProps {
  brandColor?: string;
}

export const BNPSimulator: React.FC<BNPSimulatorProps> = ({ brandColor = '#00915A' }) => {
  const [paymentsCount, setPaymentsCount] = useState<number>(10);
  const [hasMobility, setHasMobility] = useState<boolean>(true);

  const isPaymentsMet = paymentsCount >= 10;
  const openingBonus = isPaymentsMet ? 80 : 0;
  const mobilityBonus = hasMobility ? 80 : 0;
  const totalBonus = openingBonus + mobilityBonus;

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-3.5 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Simulateur BNP Paribas
          </div>
          <h3 className="text-base sm:text-xl font-bold text-stone-900 tracking-tight leading-snug">
            Calculez votre prime BNP Paribas (jusqu'à 160 €)
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
            Dépôt libre dès 1 €, 10 paiements par carte (même 0,01 €) pour débloquer 80 € + 80 € de mobilité bancaire.
          </p>
        </div>

        {/* Live Total Display */}
        <div className="bg-stone-50 rounded-xl p-3 sm:p-4 text-left sm:text-right border border-stone-100 w-full sm:w-auto sm:min-w-[180px]">
          <span className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-400 font-semibold block">
            Prime totale estimée
          </span>
          <div className="flex items-baseline sm:justify-end gap-1.5 mt-0.5">
            <span
              className="text-2xl sm:text-4xl font-extrabold text-stone-900 font-num tracking-tight"
              style={{ color: brandColor }}
            >
              {totalBonus} €
            </span>
            <span className="text-xs text-stone-500 font-medium">net d'impôts</span>
          </div>
        </div>
      </div>

      <div className="mt-5 sm:mt-8 space-y-4 sm:space-y-6">
        {/* 10 Payments Interactive Tracker */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5 sm:mb-3">
            <label className="text-xs sm:text-sm font-semibold text-stone-800 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Paiements par carte réalisés :</span>
              <span className="font-num text-xs sm:text-base font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-900">
                {paymentsCount} / 10
              </span>
            </label>
            <span className={`text-[11px] font-semibold ${isPaymentsMet ? 'text-emerald-700' : 'text-amber-600'}`}>
              {isPaymentsMet ? 'Prime de 80 € débloquée !' : `Encore ${10 - paymentsCount} paiement(s) requis`}
            </span>
          </div>

          <div className="relative pt-1">
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={paymentsCount}
              onChange={(e) => setPaymentsCount(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#00915A]"
            />
            <div className="flex justify-between text-[10px] sm:text-[11px] text-stone-400 mt-2 font-num">
              <span>0</span>
              <span>5 paiements</span>
              <span>10 paiements (80 €)</span>
            </div>
          </div>

          <p className="text-[11px] sm:text-xs text-stone-500 mt-2 italic leading-relaxed">
            Astuce : aucun montant minimum n'est imposé — 10 paiements de 0,01 € (soit 0,10 € au total) suffisent pour débloquer les 80 €.
          </p>
        </div>

        {/* Mobility Bank Checkbox */}
        <div className="bg-stone-50 border border-stone-200 rounded-xl p-3 sm:p-5">
          <label className="flex items-start gap-2.5 sm:gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasMobility}
              onChange={(e) => setHasMobility(e.target.checked)}
              className="mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded border-stone-300 text-[#00915A] focus:ring-[#00915A] accent-[#00915A] cursor-pointer shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-xs sm:text-sm font-bold text-stone-900 leading-snug">
                  Activer la mobilité bancaire BNP Paribas
                </span>
                <span className="text-[10px] sm:text-xs font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                  +80 € offerts
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-stone-500 mt-1 leading-relaxed">
                Transférez gratuitement vos prélèvements ou virements récurrents vers votre compte BNP Paribas pour encaisser 80 € supplémentaires.
              </p>
            </div>
          </label>
        </div>

        {/* Detailed Breakdown */}
        <div className="border border-stone-100 bg-stone-50/50 rounded-xl p-3 sm:p-5 space-y-2.5 sm:space-y-3">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-stone-400">
            Détail de votre prime :
          </h4>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Premier dépôt d'activation :</span>
              </span>
              <span className="font-bold text-stone-900 text-xs sm:text-sm shrink-0 whitespace-nowrap">
                Libre (dès 1 €)
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                {isPaymentsMet ? (
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-stone-300 shrink-0 mt-0.5" />
                )}
                <span className="leading-snug">Prime d'ouverture (10 paiements dès 0,01 €) :</span>
              </span>
              <span
                className={`font-bold font-num text-xs sm:text-sm shrink-0 whitespace-nowrap ${
                  isPaymentsMet ? 'text-stone-900' : 'text-stone-400'
                }`}
              >
                {isPaymentsMet ? '+80 €' : '0 €'}
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                {hasMobility ? (
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-stone-300 shrink-0 mt-0.5" />
                )}
                <span className="leading-snug">Prime mobilité bancaire :</span>
              </span>
              <span
                className={`font-bold font-num text-xs sm:text-sm shrink-0 whitespace-nowrap ${
                  hasMobility ? 'text-stone-900' : 'text-stone-400'
                }`}
              >
                {hasMobility ? '+80 €' : '0 €'}
              </span>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
            <span className="font-bold text-stone-900 text-xs sm:text-sm leading-snug">
              Total à percevoir sur votre compte :
            </span>
            <span
              className="text-lg sm:text-2xl font-extrabold text-stone-900 font-num shrink-0 whitespace-nowrap"
              style={{ color: brandColor }}
            >
              {totalBonus} €
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-stone-500 leading-snug">
          <ShieldCheck className="w-4 h-4 text-stone-400 shrink-0" />
          <span>Le premier dépôt est libre (1 € suffit) et reste 100 % disponible sur votre compte BNP Paribas.</span>
        </div>
      </div>
    </div>
  );
};
