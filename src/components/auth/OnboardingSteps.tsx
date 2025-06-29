import React from 'react';
import { Check } from "lucide-react";
import { OnboardingStep } from "./types";

interface OnboardingStepsProps {
  steps: OnboardingStep[];
  currentStep: number;
}

export const OnboardingSteps: React.FC<OnboardingStepsProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
              step.id < currentStep
                ? 'bg-green-500 border-green-500 text-white'
                : step.id === currentStep
                ? 'bg-blue-500 border-blue-500 text-white'
                : 'bg-gray-100 border-gray-300 text-gray-400'
            }`}
          >
            {step.id < currentStep ? (
              <Check className="h-5 w-5" />
            ) : (
              <span className="text-sm font-medium">{step.id}</span>
            )}
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-16 h-0.5 mx-2 transition-all ${
                step.id < currentStep ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}; 