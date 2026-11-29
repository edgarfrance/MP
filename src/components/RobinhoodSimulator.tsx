import React, { useState } from 'react';
import { CheckCircle2, Zap, ShieldCheck, ArrowRightLeft } from 'lucide-react';

interface RobinhoodSimulatorProps {
  brandColor?: string;
}

export const RobinhoodSimulator: React.FC<RobinhoodSimulatorProps> = ({ brandColor = '#18181B' }) => {
  const [deposit, setDeposit] = useState<number>(20);

  const isEligible = deposit >= 20;
  const bonus = isEligible ? 30 : 0;

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-3.5 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-lime-50 text-lime-800 border border-lime-200/80 mb-2">
            <Zap className="w-3.5 h-3.5" />
            Offre 100 % en ligne • Robinhood
          </div>
          <h3 className="text-base sm:text-xl font-bold text-stone-900 tracking-tight leading-snug">
            30 € reçus instantanément en crypto dès 20 € déposés
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
            Dépôt minimum de 20 €. Votre prime de 30 € est créditée immédiatement et échangeable en euros instantanément.
          </p>
        </div>

        {/* Live Bonus Display */}
        <div className="bg-stone-50 rounded-xl p-3 sm:p-4 text-left sm:text-right border border-stone-100 w-full sm:w-auto sm:min-w-[180px]">
          <span className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-400 font-semibold block">
            Prime instantanée
          </span>
          <div className="flex items-baseline sm:justify-end gap-1.5 mt-0.5">
            <span
              className="text-2xl sm:text-4xl font-extrabold font-num tracking-tight"
              style={{ color: isEligible ? brandColor : '#A8A29E' }}
            >
              {bonus} €
            </span>
            <span className="text-xs text-stone-500 font-medium">instantanés</span>
          </div>
        </div>
      </div>

      <div className="mt-5 sm:mt-8 space-y-4 sm:space-y-6">
        {/* Deposit Selector */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5 sm:mb-3">
            <label className="text-xs sm:text-sm font-semibold text-stone-800 flex items-center gap-2">
              <span>Montant de votre 1<sup>er</sup> dépôt :</span>
              <span className="font-num text-xs sm:text-base font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-900">
                {deposit} €
              </span>
            </label>
            <span className={`text-[11px] font-semibold ${isEligible ? 'text-lime-700' : 'text-amber-600'}`}>
              {isEligible ? 'Condition remplie (minimum 20 €)' : 'Minimum 20 € requis pour la prime'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 mb-3 sm:mb-4">
            {[
              { val: 20, label: '20 € (Mini)', note: '30 € offerts' },
              { val: 50, label: '50 €', note: '30 € offerts' },
              { val: 100, label: '100 €', note: '30 € offerts' },
            ].map((tier) => (
              <button
                key={tier.val}
                type="button"
                onClick={() => setDeposit(tier.val)}
                className={`p-1.5 sm:py-2.5 sm:px-3 rounded-xl text-center sm:text-left border transition-all cursor-pointer ${
                  deposit === tier.val
                    ? 'border-stone-900 bg-lime-50/70 text-stone-900 font-semibold shadow-2xs'
                    : 'border-stone-200 bg-white hover:border-stone-300 text-stone-600'
                }`}
              >
                <div className="font-semibold text-stone-900 text-[11px] sm:text-sm truncate">{tier.label}</div>
                <div className="text-[9.5px] sm:text-[11px] text-lime-800 font-medium mt-0.5 leading-tight">{tier.note}</div>
              </button>
            ))}
          </div>

          <div className="relative pt-1">
            <input
              type="range"
              min="5"
              max="150"
              step="5"
              value={deposit}
              onChange={(e) => setDeposit(Number(e.target.value))}
              className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-stone-900"
            />
            <div className="flex justify-between text-[10px] sm:text-[11px] text-stone-400 mt-2 font-num">
              <span>5 €</span>
              <span>20 € (Mini)</span>
              <span>100 €</span>
              <span>150 €</span>
            </div>
          </div>
        </div>

        {/* Instant Crypto -> Euro Highlight */}
        <div className="bg-lime-50/60 border border-lime-200 rounded-xl p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3">
          <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5 text-lime-800 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            <strong className="text-stone-900 block mb-0.5">Prime crypto échangeable en euros instantanément</strong>
            Dès que votre dépôt de 20 € arrive, les 30 € de crypto sont crédités immédiatement sur votre compte et vous pouvez les convertir en euros dans la foulée.
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="border border-stone-100 bg-stone-50/50 rounded-xl p-3 sm:p-5 space-y-2.5 sm:space-y-3">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-stone-400">
            Récapitulatif de l'opération :
          </h4>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Votre dépôt initial (reste disponible) :</span>
              </span>
              <span className="font-bold text-stone-900 font-num text-xs sm:text-sm shrink-0 whitespace-nowrap">
                {deposit} €
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                {isEligible ? (
                  <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-stone-300 shrink-0 mt-0.5" />
                )}
                <span className="leading-snug">Prime reçue instantanément en crypto :</span>
              </span>
              <span
                className={`font-bold font-num text-xs sm:text-sm shrink-0 whitespace-nowrap ${
                  isEligible ? 'text-lime-800' : 'text-stone-400'
                }`}
              >
                {isEligible ? '+30 €' : '0 €'}
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Conversion en euros & inscription :</span>
              </span>
              <span className="font-semibold text-stone-900 text-xs sm:text-sm shrink-0 whitespace-nowrap">
                Instantanée • 100 % en ligne
              </span>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
            <span className="font-bold text-stone-900 text-xs sm:text-sm leading-snug">
              Solde total sur votre compte (dépôt + prime) :
            </span>
            <span
              className="text-lg sm:text-2xl font-extrabold font-num shrink-0 whitespace-nowrap"
              style={{ color: brandColor }}
            >
              {deposit + bonus} €
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-stone-500 leading-snug">
          <ShieldCheck className="w-4 h-4 text-stone-400 shrink-0" />
          <span>Offre uniquement en ligne : dépôt minimum de 20 €, prime de 30 € créditée instantanément.</span>
        </div>
      </div>
    </div>
  );
};
