import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Heart, Leaf, DollarSign, TrendingUp, Check } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (answers: OnboardingAnswers) => void;
}

export interface OnboardingAnswers {
  styleGoals: string[];
  values: string[];
  priceRange: string;
  shoppingFrequency: string;
  favoriteCategories: string[];
}

const questions = [
  {
    id: 'styleGoals',
    title: 'What are your style goals?',
    subtitle: 'Choose all that apply',
    icon: Sparkles,
    options: [
      'Build a capsule wardrobe',
      'Discover new brands',
      'Refine my personal style',
      'Shop more sustainably',
      'Reduce impulse purchases'
    ]
  },
  {
    id: 'values',
    title: 'What matters most to you?',
    subtitle: 'Select your priorities',
    icon: Heart,
    options: [
      'Sustainability',
      'Quality over quantity',
      'Supporting local brands',
      'Timeless pieces',
      'Budget-conscious',
      'Latest trends'
    ]
  },
  {
    id: 'priceRange',
    title: 'Your typical price range',
    subtitle: 'Pick one that feels right',
    icon: DollarSign,
    options: [
      'Under $50',
      '$50 - $150',
      '$150 - $300',
      '$300 - $500',
      'Over $500'
    ],
    single: true
  },
  {
    id: 'shoppingFrequency',
    title: 'How often do you shop?',
    subtitle: 'Be honest!',
    icon: TrendingUp,
    options: [
      'Weekly',
      'Monthly',
      'Every few months',
      'Seasonally',
      'Rarely'
    ],
    single: true
  },
  {
    id: 'favoriteCategories',
    title: 'What do you love shopping for?',
    subtitle: 'Your favorite categories',
    icon: Sparkles,
    options: [
      'Tops & Shirts',
      'Bottoms & Pants',
      'Dresses',
      'Shoes',
      'Outerwear',
      'Accessories',
      'Activewear'
    ]
  }
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<OnboardingAnswers>>({
    styleGoals: [],
    values: [],
    favoriteCategories: []
  });

  const currentQuestion = questions[currentStep];
  const isSingleChoice = currentQuestion.single;
  const Icon = currentQuestion.icon;

  const handleOptionToggle = (option: string) => {
    const key = currentQuestion.id as keyof OnboardingAnswers;
    
    if (isSingleChoice) {
      setAnswers({ ...answers, [key]: option });
    } else {
      const currentArray = (answers[key] as string[]) || [];
      const newArray = currentArray.includes(option)
        ? currentArray.filter(item => item !== option)
        : [...currentArray, option];
      setAnswers({ ...answers, [key]: newArray });
    }
  };

  const isOptionSelected = (option: string) => {
    const key = currentQuestion.id as keyof OnboardingAnswers;
    if (isSingleChoice) {
      return answers[key] === option;
    }
    return (answers[key] as string[])?.includes(option) || false;
  };

  const canProceed = () => {
    const key = currentQuestion.id as keyof OnboardingAnswers;
    if (isSingleChoice) {
      return !!answers[key];
    }
    return (answers[key] as string[])?.length > 0;
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(answers as OnboardingAnswers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--cream))] noise-texture flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl"
      >
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm text-[hsl(var(--slate))] font-medium">
              Step {currentStep + 1} of {questions.length}
            </p>
            <p className="text-sm text-[hsl(var(--slate))] font-medium">
              {Math.round(((currentStep + 1) / questions.length) * 100)}%
            </p>
          </div>
          <div className="h-2 bg-white rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[hsl(var(--terracotta))] to-[hsl(var(--sage))]"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-12 rounded-2xl bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
              {/* Question Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[hsl(var(--terracotta))] to-[hsl(var(--sage))] mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="font-display text-4xl font-light text-[hsl(var(--charcoal))] mb-3">
                  {currentQuestion.title}
                </h2>
                <p className="text-lg text-[hsl(var(--slate))]">
                  {currentQuestion.subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                {currentQuestion.options.map((option, index) => {
                  const selected = isOptionSelected(option);
                  
                  return (
                    <motion.button
                      key={option}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleOptionToggle(option)}
                      className={`
                        p-6 rounded-xl text-left transition-all duration-300
                        ${selected
                          ? 'bg-[hsl(var(--charcoal))] text-white shadow-lg scale-105'
                          : 'bg-[hsl(var(--cream))] text-[hsl(var(--charcoal))] hover:bg-white hover:shadow-md'
                        }
                      `}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-lg">{option}</span>
                        {selected && (
                          <Check className="w-5 h-5 flex-shrink-0" />
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                {currentStep > 0 && (
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    size="lg"
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  size="lg"
                  className={`${currentStep === 0 ? 'w-full' : 'flex-1'} bg-[hsl(var(--charcoal))] hover:bg-[hsl(var(--slate))]`}
                >
                  {currentStep === questions.length - 1 ? 'Complete' : 'Continue'}
                </Button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Skip Option */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6"
        >
          <button
            onClick={() => onComplete(answers as OnboardingAnswers)}
            className="text-sm text-[hsl(var(--slate))] hover:text-[hsl(var(--charcoal))] transition-colors"
          >
            Skip for now
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
