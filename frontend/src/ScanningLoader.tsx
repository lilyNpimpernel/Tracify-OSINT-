// src/src/ScanningLoader.tsx
import React, { useState, useEffect } from "react";
import { Radar, Search, Database, Shield } from "lucide-react";
import { Progress } from "./Progress.tsx"; // <- include .tsx

export const ScanningLoader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { icon: Search, label: "Facial Recognition Analysis", duration: 2000 },
    { icon: Database, label: "Cross-referencing Databases", duration: 3000 },
    { icon: Shield, label: "Criminal Record Search", duration: 2500 },
    { icon: Radar, label: "Social Media Scanning", duration: 2000 },
  ];

  useEffect(() => {
    const totalDuration = steps.reduce((acc, step) => acc + step.duration, 0);
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += 100;
      setProgress(Math.min((elapsed / totalDuration) * 100, 100));

      let stepTime = 0;
      for (let i = 0; i < steps.length; i++) {
        stepTime += steps[i].duration;
        if (elapsed <= stepTime) {
          setCurrentStep(i);
          break;
        }
      }

      if (elapsed >= totalDuration) clearInterval(interval);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white border rounded-lg p-8 shadow-lg">
        <div className="text-center space-y-6">
          <div className="relative w-32 h-32 mx-auto">
            <div className="absolute inset-0 border-2 border-blue-200 rounded-full"></div>
            <div className="absolute inset-2 border-2 border-blue-300 rounded-full animate-pulse"></div>
            <div className="absolute inset-4 border-2 border-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Radar className="w-8 h-8 text-blue-500 animate-pulse" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Analyzing Target</h3>
            <p className="text-gray-500">Running comprehensive intelligence scan...</p>
          </div>

          <Progress value={progress} className="w-full" />
          <p className="text-sm text-gray-500">{Math.round(progress)}% Complete</p>

          <div className="flex items-center justify-center gap-3 p-4 bg-gray-100 rounded-lg">
            {steps[currentStep] && (
              <>
                {(() => {
                  const Icon = steps[currentStep].icon;
                  return <Icon className="w-5 h-5 text-blue-500 animate-pulse" />;
                })()}
                <span className="text-gray-800">{steps[currentStep].label}</span>
              </>
            )}
          </div>

          <div className="flex justify-center gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i <= currentStep ? "bg-blue-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
