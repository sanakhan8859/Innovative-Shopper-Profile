import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { SustainabilityMetrics } from '@/types/shopper';
import { Leaf, TrendingDown, Award, Package } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface SustainabilityScorecardProps {
  metrics: SustainabilityMetrics;
}

export function SustainabilityScorecard({ metrics }: SustainabilityScorecardProps) {
  const ethicalPercentage = (metrics.ethicalBrands / metrics.totalBrands) * 100;

  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2 flex items-center gap-3">
            <Leaf className="w-8 h-8 text-[hsl(var(--sage))]" />
            Sustainability Score
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Your environmental impact & conscious choices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cost Per Wear */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-[hsl(var(--sage))]" />
              <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))]">
                Cost Per Wear
              </h3>
            </div>
            <div className="bg-[hsl(var(--cream))] rounded-lg p-4">
              <p className="font-mono-data text-3xl font-bold text-[hsl(var(--charcoal))]">
                ${metrics.costPerWear.toFixed(2)}
              </p>
              <p className="text-xs text-[hsl(var(--slate))] mt-1">
                Excellent value! Items are well-loved
              </p>
            </div>
          </motion.div>

          {/* Return Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[hsl(var(--ochre))]" />
              <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))]">
                Return Rate
              </h3>
            </div>
            <div className="bg-[hsl(var(--cream))] rounded-lg p-4">
              <p className="font-mono-data text-3xl font-bold text-[hsl(var(--charcoal))]">
                {metrics.returnRate}%
              </p>
              <p className="text-xs text-[hsl(var(--slate))] mt-1">
                Below average - great fit choices!
              </p>
            </div>
          </motion.div>

          {/* Carbon Footprint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[hsl(var(--sage))]" />
              <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))]">
                Carbon Footprint
              </h3>
            </div>
            <div className="bg-[hsl(var(--cream))] rounded-lg p-4">
              <p className="font-mono-data text-3xl font-bold text-[hsl(var(--charcoal))]">
                {metrics.carbonFootprint} kg
              </p>
              <p className="text-xs text-[hsl(var(--slate))] mt-1">
                CO₂ from production & shipping
              </p>
            </div>
          </motion.div>

          {/* Ethical Brands */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[hsl(var(--terracotta))]" />
              <h3 className="text-sm font-semibold tracking-wide uppercase text-[hsl(var(--charcoal))]">
                Ethical Brands
              </h3>
            </div>
            <div className="bg-[hsl(var(--cream))] rounded-lg p-4">
              <div className="flex items-end gap-2 mb-2">
                <p className="font-mono-data text-3xl font-bold text-[hsl(var(--charcoal))]">
                  {metrics.ethicalBrands}
                </p>
                <p className="text-lg text-[hsl(var(--slate))] mb-1">
                  of {metrics.totalBrands}
                </p>
              </div>
              <Progress value={ethicalPercentage} className="h-2" />
              <p className="text-xs text-[hsl(var(--slate))] mt-2">
                {ethicalPercentage.toFixed(0)}% of your purchases
              </p>
            </div>
          </motion.div>
        </div>

        {/* Overall Sustainability Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 bg-gradient-to-r from-[hsl(var(--sage))] to-[hsl(var(--terracotta))] rounded-xl text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">
                Overall Sustainability Rating
              </h3>
              <p className="text-sm opacity-90">
                You're making conscious choices that matter
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-5xl font-light">B+</p>
              <p className="text-xs opacity-90 mt-1">Keep it up!</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Card>
  );
}
