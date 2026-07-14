"use client";

import { useState, useMemo } from "react";
import { Calculator } from "lucide-react";

export function MortgageCalculator({ propertyPrice }: { propertyPrice: number }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  });

  const specs = useMemo(() => {
    const downPayment = propertyPrice * (downPaymentPct / 100);
    const principal = propertyPrice - downPayment;
    const monthlyRate = (interestRate / 100) / 12;
    const months = years * 12;
    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    // Estimates
    const propertyTaxes = (propertyPrice * 0.012) / 12; // ~1.2% annual
    const hazardInsurance = (propertyPrice * 0.003) / 12; // ~0.3% annual
    
    return {
      downPayment,
      principal,
      monthlyPayment,
      propertyTaxes,
      hazardInsurance,
      totalMonthly: monthlyPayment + propertyTaxes + hazardInsurance
    };
  }, [propertyPrice, downPaymentPct, interestRate, years]);

  return (
    <div className="bg-white p-8 rounded-xl border border-[#dcd4c1] shadow-xl overflow-hidden mt-6">
       <div className="flex flex-col md:flex-row gap-12">
          
          <div className="flex-1 space-y-8">
             <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold text-[#6b6658] uppercase">
                   <label>Down Payment</label>
                   <span>{downPaymentPct}% ({formatter.format(specs.downPayment)})</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="100" step="5" 
                  value={downPaymentPct} 
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full h-2 bg-[#f0ebe1] rounded-lg appearance-none cursor-pointer accent-[#818263]" 
                />
             </div>
             
             <div className="space-y-2">
                <div className="flex justify-between text-sm font-bold text-[#6b6658] uppercase">
                   <label>Interest Rate</label>
                   <span>{interestRate}%</span>
                </div>
                <input 
                  type="range" 
                  min="2" max="10" step="0.125" 
                  value={interestRate} 
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-[#f0ebe1] rounded-lg appearance-none cursor-pointer accent-[#818263]" 
                />
             </div>

             <div className="space-y-3">
                <label className="text-sm font-bold text-[#6b6658] uppercase">Loan Program</label>
                <div className="grid grid-cols-3 gap-3">
                   {[15, 20, 30].map(yr => (
                     <button 
                       key={yr}
                       onClick={() => setYears(yr)}
                       className={`py-2 px-3 border rounded text-sm font-semibold transition-colors ${years === yr ? 'bg-[#818263] text-white border-[#818263]' : 'bg-transparent text-[#2c2a24] border-[#dcd4c1] hover:bg-[#f6ead4]'}`}
                     >
                       {yr} Years
                     </button>
                   ))}
                </div>
             </div>
          </div>

          <div className="md:w-80 p-8 rounded-xl bg-gradient-to-br from-[#2c2a24] to-[#1a1b18] text-white shadow-2xl relative overflow-hidden">
             <Calculator className="absolute -bottom-6 -right-6 size-40 opacity-5 text-white" />
             <p className="text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-2">Est. Monthly Cost</p>
             <p className="text-5xl font-heading font-bold text-[#f6ead4] mb-8">{formatter.format(specs.totalMonthly)}</p>
             
             <div className="space-y-4 text-sm font-medium pt-6 border-t border-white/20">
                <div className="flex justify-between items-center text-white/90">
                   <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#f6ead4]"></div> Principal & Interest</div>
                   <span>{formatter.format(specs.monthlyPayment)}</span>
                </div>
                <div className="flex justify-between items-center text-white/90">
                   <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#818263]"></div> Property Taxes</div>
                   <span>{formatter.format(specs.propertyTaxes)}</span>
                </div>
                <div className="flex justify-between items-center text-white/90">
                   <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-white/40"></div> Home Insurance</div>
                   <span>{formatter.format(specs.hazardInsurance)}</span>
                </div>
             </div>
          </div>

       </div>
    </div>
  );
}
