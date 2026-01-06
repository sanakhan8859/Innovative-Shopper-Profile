import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { TimelineData } from '@/types/shopper';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar } from 'lucide-react';

interface ShoppingRhythmProps {
  timelineData: TimelineData[];
  onPeriodClick?: (data: TimelineData) => void;
}

export function ShoppingRhythm({ timelineData, onPeriodClick }: ShoppingRhythmProps) {
  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2 flex items-center gap-3">
            <Calendar className="w-8 h-8" />
            Shopping Rhythm
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Your purchase patterns over time
          </p>
        </div>

        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={timelineData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              onClick={(data) => data && onPeriodClick?.(data.activePayload?.[0]?.payload)}
            >
              <defs>
                <linearGradient id="colorSpending" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--terracotta))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--terracotta))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--cream))" />
              <XAxis 
                dataKey="date" 
                stroke="hsl(var(--slate))"
                style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--slate))"
                style={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value: number, name: string) => {
                  if (name === 'spending') return [`$${value}`, 'Spending'];
                  return [value, 'Purchases'];
                }}
              />
              <Area 
                type="monotone" 
                dataKey="spending" 
                stroke="hsl(var(--terracotta))" 
                strokeWidth={3}
                fill="url(#colorSpending)"
                style={{ cursor: 'pointer' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[hsl(var(--cream))]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--slate))] mb-1">
              Avg. Monthly
            </p>
            <p className="font-mono-data text-2xl font-semibold text-[hsl(var(--charcoal))]">
              {Math.round(timelineData.reduce((acc, t) => acc + t.purchases, 0) / timelineData.length)}
            </p>
            <p className="text-xs text-[hsl(var(--slate))]">purchases</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--slate))] mb-1">
              Total Spent
            </p>
            <p className="font-mono-data text-2xl font-semibold text-[hsl(var(--charcoal))]">
              ${timelineData.reduce((acc, t) => acc + t.spending, 0)}
            </p>
            <p className="text-xs text-[hsl(var(--slate))]">last 4 months</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <p className="text-xs uppercase tracking-wide text-[hsl(var(--slate))] mb-1">
              Peak Month
            </p>
            <p className="font-mono-data text-2xl font-semibold text-[hsl(var(--charcoal))]">
              {timelineData.reduce((max, t) => t.spending > max.spending ? t : max, timelineData[0]).date}
            </p>
            <p className="text-xs text-[hsl(var(--slate))]">highest spending</p>
          </motion.div>
        </div>
      </div>
    </Card>
  );
}
