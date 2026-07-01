import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';

export default function Membership() {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'annual'

  const plans = [
    {
      name: 'Basic',
      price: billingPeriod === 'monthly' ? 1499 : 1199,
      features: [
        { name: 'Standard Gym Access', included: true },
        { name: 'Cardio & Strength Area', included: true },
        { name: 'Locker & Shower Access', included: true },
        { name: 'Group Fitness Classes', included: false },
        { name: 'Certified Coach Support', included: false },
        { name: 'Personalized Diet Plan', included: false },
        { name: '1-on-1 Personal Training', included: false },
      ],
      popular: false,
      cta: 'Get Started',
    },
    {
      name: 'Pro',
      price: billingPeriod === 'monthly' ? 2999 : 2399,
      features: [
        { name: 'Standard Gym Access', included: true },
        { name: 'Cardio & Strength Area', included: true },
        { name: 'Locker & Shower Access', included: true },
        { name: 'Group Fitness Classes', included: true },
        { name: 'Certified Coach Support', included: true },
        { name: 'Personalized Diet Plan', included: false },
        { name: '1-on-1 Personal Training', included: false },
      ],
      popular: true,
      cta: 'Go Pro Now',
    },
    {
      name: 'Elite',
      price: billingPeriod === 'monthly' ? 4999 : 3999,
      features: [
        { name: 'Standard Gym Access', included: true },
        { name: 'Cardio & Strength Area', included: true },
        { name: 'Locker & Shower Access', included: true },
        { name: 'Group Fitness Classes', included: true },
        { name: 'Certified Coach Support', included: true },
        { name: 'Personalized Diet Plan', included: true },
        { name: '1-on-1 Personal Training', included: true },
      ],
      popular: false,
      cta: 'Claim Elite Privileges',
    },
  ];

  return (
    <section id="membership" className="relative py-24 bg-gymDark overflow-hidden">
      
      {/* Background radial accent glow */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gymLime/5 filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Membership Pricing</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Choose Your <span className="text-gradient-lime">Commitment Level</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Transparent plans with no hidden initiation costs. Unlock the space, coaches, and intensity that fits your workflow.
          </p>

          {/* Billing Toggle Switch */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className={`text-xs font-semibold tracking-wider transition-colors duration-300 ${billingPeriod === 'monthly' ? 'text-white' : 'text-gray-500'}`}>
              MONTHLY
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
              className="relative w-16 h-8 rounded-full bg-gymGray border border-gray-700 flex items-center p-1 cursor-pointer transition-colors duration-300 hover:border-gymLime"
              aria-label="Toggle billing duration"
            >
              <div 
                className={`w-6 h-6 rounded-full bg-gymLime transition-all duration-300 shadow-md ${
                  billingPeriod === 'annual' ? 'translate-x-8 bg-white' : 'translate-x-0'
                }`} 
              />
            </button>
            <span className={`text-xs font-semibold tracking-wider transition-colors duration-300 flex items-center gap-2 ${billingPeriod === 'annual' ? 'text-gymLime' : 'text-gray-500'}`}>
              ANNUALLY 
              <span className="px-2 py-0.5 rounded-full bg-gymLime/15 text-[9px] font-bold text-gymLime border border-gymLime/25">
                SAVE 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular 
                  ? 'bg-gymCard border-2 border-gymLime shadow-lime-glow animate-glow-pulse md:scale-105 z-10' 
                  : 'bg-gymCard/60 border border-gymGray/40 hover:border-gray-700'
              }`}
            >
              {/* Badge for popular plan */}
              {plan.popular && (
                <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-gymLime text-black text-[10px] font-bold uppercase tracking-[0.15em] flex items-center gap-1 shadow-md">
                  <Sparkles size={12} />
                  Most Popular
                </div>
              )}

              <div>
                {/* Plan Name & Pricing */}
                <span className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">
                  {plan.name} Plan
                </span>
                
                <div className="mt-4 flex items-baseline gap-1 text-white">
                  <span className="text-xl font-bold">₹</span>
                  <span className="text-5xl font-extrabold tracking-tight font-montserrat">
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-xs font-medium ml-1">/ month</span>
                </div>
                
                <p className="text-[10px] text-gray-500 font-medium tracking-wide mt-1">
                  {billingPeriod === 'annual' ? 'Billed annually' : 'Billed month-to-month'}
                </p>

                {/* Separator */}
                <div className="h-[1px] bg-gymGray/60 my-6" />

                {/* Features List */}
                <ul className="space-y-4">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-xs">
                      {feature.included ? (
                        <div className="p-0.5 rounded-full bg-gymLime/10 text-gymLime border border-gymLime/25">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      ) : (
                        <div className="p-0.5 rounded-full bg-gymRed/10 text-gymRed/40 border border-gymRed/15">
                          <X size={12} />
                        </div>
                      )}
                      <span className={feature.included ? 'text-gray-300 font-light' : 'text-gray-600 font-light line-through'}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Purchase Button */}
              <div className="mt-8">
                <a
                  href="#contact"
                  className={`block w-full py-4 rounded-xl text-center text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gymLime text-black hover:bg-white hover:shadow-lg'
                      : 'bg-gymGray/80 text-white border border-gray-700 hover:border-gymLime hover:text-gymLime hover:bg-gymLime/5'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing disclaimer */}
        <div className="text-center mt-12 text-[10px] text-gray-500 max-w-sm mx-auto font-light">
          * Terms apply. Monthly subscription can be cancelled anytime with a 30-day billing cycle notice. Annual packages paid upfront are non-refundable.
        </div>

      </div>
    </section>
  );
}
