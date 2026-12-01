import React, { useState } from 'react';
import { CheckCircle2, Sparkles, ShieldCheck, Repeat, TrendingUp } from 'lucide-react';

interface TradeRepublicSimulatorProps {
  brandColor?: string;
}

export const TradeRepublicSimulator: React.FC<TradeRepublicSimulatorProps> = ({
  brandColor = '#1D4ED8',
}) => {
  const [investmentsDone, setInvestmentsDone] = useState<boolean[]>([true, true, true]);

  const completedCount = investmentsDone.filter(Boolean).length;
  const isUnlocked = completedCount === 3;

  const toggleInvestment = (index: number) => {
    setInvestmentsDone((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const exampleTrades = [
    { label: 'Investissement n°1', example: 'Ex : 5 € sur une action (revendable direct)' },
    { label: 'Investissement n°2', example: 'Ex : 5 € sur une crypto (revendable direct)' },
    { label: 'Investissement n°3', example: 'Ex : 5 € sur un ETF ou une autre action' },
  ];

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-3.5 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-stone-100">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Simulateur Trade Republic
          </div>
          <h3 className="text-base sm:text-xl font-bold text-stone-900 tracking-tight leading-snug">
            Prime aléatoire entre 5 € et 200 € versée instantanément
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 mt-1 leading-relaxed">
            Déposez 100 € (retirables directement après) et faites 3 petits investissements différents pour débloquer votre prime (souvent un gros montant gagné).
          </p>
        </div>

        {/* Live Bonus Display */}
        <div className="bg-stone-50 rounded-xl p-3 sm:p-4 text-left sm:text-right border border-stone-100 w-full sm:w-auto sm:min-w-[195px]">
          <span className="text-[10px] sm:text-xs uppercase tracking-wider text-stone-400 font-semibold block">
            Prime aléatoire
          </span>
          <div className="flex items-baseline sm:justify-end gap-1.5 mt-0.5">
            <span
              className="text-2xl sm:text-3xl font-extrabold font-num tracking-tight whitespace-nowrap"
              style={{ color: isUnlocked ? brandColor : '#A8A29E' }}
            >
              {isUnlocked ? '5 € – 200 €' : '0 €'}
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] text-emerald-700 font-semibold block mt-0.5">
            {isUnlocked ? 'Versée instantanément' : `${3 - completedCount} investissement(s) restant(s)`}
          </span>
        </div>
      </div>

      <div className="mt-5 sm:mt-8 space-y-4 sm:space-y-6">
        {/* 3 Investments Interactive Checklist */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2.5 sm:mb-3">
            <label className="text-xs sm:text-sm font-semibold text-stone-800 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-700 shrink-0" />
              <span>3 investissements différents avec vos 100 € :</span>
              <span className="font-num text-xs sm:text-sm font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-900">
                {completedCount} / 3
              </span>
            </label>
            <span className={`text-[11px] font-semibold ${isUnlocked ? 'text-emerald-700' : 'text-amber-600'}`}>
              {isUnlocked ? 'Prime débloquée instantanément !' : 'Cochez les 3 achats'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
            {exampleTrades.map((trade, idx) => {
              const checked = investmentsDone[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleInvestment(idx)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    checked
                      ? 'border-blue-600 bg-blue-50/50 shadow-2xs'
                      : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-xs sm:text-sm text-stone-900">{trade.label}</span>
                    <span
                      className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                      style={{
                        backgroundColor: checked ? brandColor : '#E5E7EB',
                        color: '#ffffff',
                      }}
                    >
                      {checked ? '✓' : ''}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 leading-snug">{trade.example}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Instant Resale & Withdrawal Callout */}
        <div className="bg-blue-50/60 border border-blue-200/80 rounded-xl p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3">
          <Repeat className="w-4 h-4 sm:w-5 sm:h-5 text-blue-700 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            <strong className="text-stone-900 block mb-0.5">
              Revendable & retirable directement après
            </strong>
            Vous pouvez par exemple faire 3 achats différents de 5 € en crypto ou en actions, les revendre directement et retirer votre dépôt de 100 € dans la foulée.
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="border border-stone-100 bg-stone-50/50 rounded-xl p-3 sm:p-5 space-y-2.5 sm:space-y-3">
          <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-stone-400">
            Récapitulatif de l'offre :
          </h4>

          <div className="space-y-2 text-xs sm:text-sm">
            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Dépôt initial requis :</span>
              </span>
              <span className="font-bold text-stone-900 font-num text-xs sm:text-sm shrink-0 whitespace-nowrap">
                100 € (retirable direct)
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1 border-b border-stone-100">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Condition de déblocage :</span>
              </span>
              <span className="font-semibold text-stone-900 text-xs sm:text-sm shrink-0 whitespace-nowrap">
                3 achats différents (ex : 3 × 5 €)
              </span>
            </div>

            <div className="flex items-start justify-between gap-2 py-1">
              <span className="text-stone-600 flex items-start gap-1.5 sm:gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="leading-snug">Versement de la prime :</span>
              </span>
              <span className="font-semibold text-emerald-700 text-xs sm:text-sm shrink-0 whitespace-nowrap">
                Instantané
              </span>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
            <span className="font-bold text-stone-900 text-xs sm:text-sm leading-snug">
              Prime aléatoire (souvent gros montant) :
            </span>
            <span
              className="text-lg sm:text-2xl font-extrabold font-num shrink-0 whitespace-nowrap"
              style={{ color: isUnlocked ? brandColor : '#A8A29E' }}
            >
              {isUnlocked ? '5 € à 200 €' : '0 €'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] sm:text-xs text-stone-500 leading-snug">
          <ShieldCheck className="w-4 h-4 text-stone-400 shrink-0" />
          <span>Dépôt de 100 € retirable directement après les 3 investissements ; prime créditée instantanément.</span>
        </div>
      </div>
    </div>
  );
};
