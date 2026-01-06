import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { ShoppingGoal } from '@/types/shopper';
import { Target, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface GoalTrackerProps {
  goals: ShoppingGoal[];
  onGoalClick?: (goal: ShoppingGoal) => void;
}

export function GoalTracker({ goals, onGoalClick }: GoalTrackerProps) {
  return (
    <Card className="p-8 rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300 noise-texture">
      <div className="space-y-6">
        <div>
          <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-2 flex items-center gap-3">
            <Target className="w-8 h-8 text-[hsl(var(--ochre))]" />
            Shopping Goals
          </h2>
          <p className="text-base text-[hsl(var(--slate))]">
            Track your intentional shopping journey
          </p>
        </div>

        <div className="space-y-6">
          {goals.map((goal, index) => {
            const progressPercent = (goal.progress / goal.target) * 100;
            
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                onClick={() => onGoalClick?.(goal)}
                className="group cursor-pointer"
              >
                <div className="p-6 rounded-xl bg-[hsl(var(--cream))] hover:bg-white hover:shadow-md transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[hsl(var(--charcoal))] mb-1">
                        {goal.title}
                      </h3>
                      <p className="text-sm text-[hsl(var(--slate))]">
                        {goal.description}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-mono-data text-2xl font-bold text-[hsl(var(--charcoal))]">
                        {goal.progress}/{goal.target}
                      </p>
                      <p className="text-xs text-[hsl(var(--slate))] mt-1">
                        {progressPercent.toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  <Progress 
                    value={progressPercent} 
                    className="h-3 mb-3"
                  />

                  <div className="flex items-center justify-between text-xs text-[hsl(var(--slate))]">
                    <span>
                      Started {new Date(goal.startDate).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </span>
                    {progressPercent >= 70 && (
                      <span className="flex items-center gap-1 text-green-600 font-medium">
                        <TrendingUp className="w-3 h-3" />
                        Almost there!
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Add Goal Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full py-4 rounded-xl border-2 border-dashed border-[hsl(var(--slate))] text-[hsl(var(--slate))] hover:border-[hsl(var(--charcoal))] hover:text-[hsl(var(--charcoal))] hover:bg-[hsl(var(--cream))] transition-all duration-300 font-medium"
        >
          + Add New Goal
        </motion.button>
      </div>
    </Card>
  );
}
