'use client';

import { useState, useEffect } from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import SleepScoreGauge from './components/SleepScoreGauge';
import PredictiveChart from './components/PredictiveChart';
import MetricCard from './components/MetricCard';
import LeaderboardCard from './components/LeaderboardCard';
import NudgeCard from './components/NudgeCard';
import WearableNowCard from './components/WearableNowCard';
import BehavioralSuggestions from './components/BehavioralSuggestions';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-pulse text-fg">Loading SleepSync...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Menu className="w-6 h-6 text-fg" />
            </button>
            <h1 className="text-2xl font-bold text-gradient">SleepSync</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-sm text-fg hover:bg-surface rounded-lg transition-colors">
              Empowering Content
            </button>
            <button className="p-2 hover:bg-surface rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-fg" />
            </button>
            <Wallet>
              <ConnectWallet>
                <Avatar className="w-10 h-10" />
                <Name className="text-fg" />
              </ConnectWallet>
            </Wallet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            value="77 | 8,455"
            label="Ricardo Medina"
            icon="🏆"
            trend="+5%"
          />
          <MetricCard
            value="135,7,100"
            label="Dave Pearce"
            icon="👤"
            trend="+2%"
          />
          <MetricCard
            value="11,63,7s"
            label="Rod Trent"
            icon="👤"
            trend="-1%"
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Predictive Sleep Quality Score */}
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-fg mb-6">
                Predictive Sleep Quality Score
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SleepScoreGauge score={6.5} label="E.M.I.T AVG" />
                <div className="flex items-end justify-around h-48">
                  {[40, 55, 45, 60, 50, 65, 55, 70, 45].map((height, i) => (
                    <div
                      key={i}
                      className="w-8 bg-gradient-to-t from-primary to-accent rounded-t-lg transition-all duration-300 hover:opacity-80"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Wearable Now & Predictive Quality Sleep */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <WearableNowCard />
              <PredictiveChart />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Wearable for Improvement */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-fg mb-4">
                Wearable for Improvement
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-fg">Sleep Flow</span>
                    <span className="text-accent font-semibold">475%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill bg-gradient-to-r from-primary to-accent"
                      style={{ width: '75%' }}
                    />
                  </div>
                </div>
                <div className="flex items-end justify-around h-32">
                  {[30, 45, 35, 60, 50, 70, 55, 65, 40, 50, 35, 45].map((height, i) => (
                    <div
                      key={i}
                      className="w-4 bg-gradient-to-t from-primary/50 to-accent/50 rounded-t transition-all duration-300"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Predictive Suggestions */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-fg mb-4">
                Predictive Suggestions
              </h3>
              <div className="space-y-3">
                <NudgeCard
                  icon="🌙"
                  title="Dietary"
                  subtitle="Reduced Jelly"
                  value="3-8h"
                  color="from-purple-500 to-pink-500"
                />
                <NudgeCard
                  icon="☕"
                  title="Caffeine"
                  subtitle="Limit intake"
                  value="125"
                  color="from-orange-500 to-yellow-500"
                />
                <NudgeCard
                  icon="⏰"
                  title="Screen Time"
                  subtitle="Reduce before bed"
                  value="2h"
                  color="from-green-500 to-teal-500"
                />
                <NudgeCard
                  icon="☕"
                  title="Coffee"
                  subtitle="Morning only"
                  value="1x"
                  color="from-amber-500 to-orange-500"
                />
              </div>
            </div>

            {/* Behavioral Suggestions */}
            <BehavioralSuggestions />

            {/* Leaderboard */}
            <LeaderboardCard />
          </div>
        </div>
      </div>
    </main>
  );
}
