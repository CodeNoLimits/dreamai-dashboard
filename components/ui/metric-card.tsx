'use client';

import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  color?: string;
  subtitle?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export const MetricCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color = "text-indigo-400", 
  subtitle,
  trend 
}: MetricCardProps) => (
  <div className="bg-gray-800/50 p-5 rounded-2xl border border-gray-700/50 flex items-center space-x-4 hover:bg-gray-800/70 transition-colors">
    <div className={`p-3 bg-gray-700/50 rounded-lg ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="flex-1">
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-white text-2xl font-bold">{value}</p>
      {subtitle && (
        <p className="text-gray-500 text-xs mt-1">{subtitle}</p>
      )}
      {trend && (
        <div className={`text-xs mt-1 flex items-center gap-1 ${
          trend.isPositive ? 'text-green-400' : 'text-red-400'
        }`}>
          <span>{trend.isPositive ? '↗' : '↘'}</span>
          <span>{Math.abs(trend.value)}%</span>
        </div>
      )}
    </div>
  </div>
);