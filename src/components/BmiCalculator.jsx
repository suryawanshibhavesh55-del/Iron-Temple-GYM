import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, Activity, Info } from 'lucide-react';

export default function BmiCalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [bmiClass, setBmiClass] = useState('');
  const [advice, setAdvice] = useState('');
  const [recommendedProg, setRecommendedProg] = useState('');

  const calculateBmi = (e) => {
    e.preventDefault();
    if (!weight || !height) return;

    const heightInMeters = parseFloat(height) / 100;
    const computedBmi = parseFloat(weight) / (heightInMeters * heightInMeters);
    const finalBmi = computedBmi.toFixed(1);

    setBmi(finalBmi);

    let classification = '';
    let healthAdvice = '';
    let prog = '';

    if (computedBmi < 18.5) {
      classification = 'Underweight';
      healthAdvice = 'Focus on high-protein nutrition and structured strength training to build functional muscle density in a healthy caloric surplus.';
      prog = 'Strength Training';
    } else if (computedBmi >= 18.5 && computedBmi < 25) {
      classification = 'Normal Weight';
      healthAdvice = 'Excellent fitness standing! Maintain your peak performance by combining hypertrophy drills with CrossFit or cardio elite conditioning.';
      prog = 'CrossFit';
    } else if (computedBmi >= 25 && computedBmi < 30) {
      classification = 'Overweight';
      healthAdvice = 'We recommend adopting a tailored fat loss protocol combined with high-intensity interval cardiovascular training to optimize metabolic rates.';
      prog = 'Weight Loss';
    } else {
      classification = 'Obese';
      healthAdvice = 'Prioritize joint-safe mobility drills, low-impact cardio, and a highly controlled nutrition plan built by our certified dietitians.';
      prog = 'Weight Loss';
    }

    setBmiClass(classification);
    setAdvice(healthAdvice);
    setRecommendedProg(prog);
  };

  const resetBmi = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setBmiClass('');
    setAdvice('');
    setRecommendedProg('');
  };

  return (
    <section id="bmi-calculator" className="relative py-24 bg-gymDark">
      
      {/* Background neon glows */}
      <div className="absolute top-10 left-0 w-80 h-80 rounded-full bg-gymLime/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Interactive Diagnostic</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Know Your <span className="text-gradient-lime font-bold">Fitness Standing</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Input your metrics to instantly compute your Body Mass Index (BMI) and unlock automated training recommendations from our database.
          </p>
        </div>

        {/* Calculator Split Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-stretch">
          
          {/* Left Column: Form Inputs */}
          <div className="lg:col-span-6 glass-card p-8 sm:p-10 rounded-3xl border border-gymGray/40 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-3 text-white mb-6">
                <div className="p-2.5 bg-gymLime/10 text-gymLime border border-gymLime/25 rounded-xl">
                  <Calculator size={20} />
                </div>
                <h3 className="text-lg font-bold font-montserrat tracking-wide uppercase">
                  BMI Calculator
                </h3>
              </div>

              <form onSubmit={calculateBmi} className="space-y-6">
                <div>
                  <label htmlFor="height-input" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    Height (in cm)
                  </label>
                  <input
                    id="height-input"
                    type="number"
                    min="100"
                    max="250"
                    placeholder="e.g. 175"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-xl text-white glass-input text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="weight-input" className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    Weight (in kg)
                  </label>
                  <input
                    id="weight-input"
                    type="number"
                    min="30"
                    max="300"
                    placeholder="e.g. 72"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                    className="w-full px-5 py-4 rounded-xl text-white glass-input text-sm"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-gymLime text-black font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-white hover:shadow-lime-glow transition-all duration-300 cursor-pointer"
                  >
                    Calculate BMI
                  </button>
                  {bmi && (
                    <button
                      type="button"
                      onClick={resetBmi}
                      className="px-5 py-4 bg-gymGray text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-gray-700 hover:border-gray-500 transition-all cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="mt-8 pt-6 border-t border-gymGray/40 text-[10px] text-gray-500 font-light flex items-start gap-2">
              <Info size={12} className="mt-0.5 text-gray-600 flex-shrink-0" />
              <span>* Body Mass Index (BMI) is a proxy indicator of body fatness. It serves as a diagnostic guideline and does not account for muscle mass ratios.</span>
            </div>
          </div>

          {/* Right Column: Dynamic Diagnosis Display */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full glass-card p-8 sm:p-10 rounded-3xl border border-gymGray/40 flex flex-col justify-center items-center relative overflow-hidden shadow-xl min-h-[350px]">
              
              {/* Conditional Rendering of Results */}
              {bmi === null ? (
                <div className="text-center py-10 flex flex-col items-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="w-16 h-16 rounded-full bg-gymLime/5 border border-gymLime/20 text-gymLime/30 flex items-center justify-center mb-6"
                  >
                    <Activity size={32} />
                  </motion.div>
                  <h4 className="text-white font-montserrat font-bold text-sm uppercase tracking-wider">
                    Diagnostic Idle
                  </h4>
                  <p className="text-xs text-gray-500 font-light mt-2 max-w-xs leading-relaxed">
                    Insert your height and weight parameters on the left to activate the diagnostics and custom training recommendations.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full flex flex-col items-center text-center"
                >
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-bold">
                    Your Computed Score
                  </span>
                  
                  {/* Glowing Score Value */}
                  <h3 className="text-6xl font-extrabold text-gymLime font-montserrat tracking-tighter mt-4 text-glow-lime">
                    {bmi}
                  </h3>

                  {/* Health Class Tag */}
                  <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mt-4 shadow-sm ${
                    bmiClass === 'Normal Weight' 
                      ? 'bg-gymLime/15 text-gymLime border border-gymLime/25' 
                      : 'bg-gymRed/15 text-gymRed border border-gymRed/25'
                  }`}>
                    {bmiClass}
                  </span>

                  {/* Divider */}
                  <div className="w-full h-[1px] bg-gymGray/60 my-6" />

                  {/* Dynamic Advice */}
                  <p className="text-xs text-gray-300 leading-relaxed font-light max-w-sm">
                    {advice}
                  </p>

                  {/* Personalized Action CTA */}
                  <div className="mt-8 w-full p-5 rounded-2xl bg-gymDark/50 border border-gymGray/35 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Recommended Regimen</span>
                      <h4 className="text-sm font-bold text-white font-montserrat tracking-wide mt-0.5">{recommendedProg}</h4>
                    </div>
                    <a 
                      href="#programs" 
                      className="px-4 py-2.5 rounded-lg bg-gymLime text-black text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-white transition-all shadow-sm cursor-pointer"
                    >
                      View Details
                      <ArrowRight size={12} />
                    </a>
                  </div>
                </motion.div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
