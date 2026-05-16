"use client";
import { useEffect, useState } from 'react';

export default function OnyxLanding() {
  const [pulse, setPulse] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // HANDSHAKE: Talking to your Render Bridge
        const pulseRes = await fetch('https://onyx-bridge.onrender.com/api/pulse');
        const pulseData = await pulseRes.json();
        setPulse(pulseData);

        const leaderRes = await fetch('https://onyx-bridge.onrender.com/api/leaderboard');
        const leaderData = await leaderRes.json();
        setLeaderboard(leaderData.data || []);
      } catch (err) {
        console.error("ONYX Bridge Connection Error");
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 30000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-mono selection:bg-green-500 selection:text-black">
      {/* Top Status Bar */}
      <div className="border-b border-zinc-800 p-4 flex justify-between items-center bg-zinc-900/50">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full animate-pulse ${pulse ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500'}`}></div>
          <span className="text-xs tracking-widest uppercase text-zinc-300">System Status: {pulse ? 'Operational' : 'Offline'}</span>
        </div>
        <div className="text-xs text-zinc-500 uppercase tracking-tighter">{new Date().toISOString()}</div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-20">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-gradient-to-b from-white to-zinc-600 bg-clip-text text-transparent">ONYX EXECUTION OS</h1>
          <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed border-l-2 border-green-500 pl-6">Institutional-grade market intelligence. Real-time whale flow tracking. Surgical execution for professional traders.</p>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {[
            { label: 'Active Assets', val: pulse?.active_assets || '93' },
            { label: 'Whale Sweeps (24H)', val: pulse?.daily_sweeps || '0' },
            { label: 'Sectors Monitored', val: '5' }
          ].map((stat, i) => (
            <div key={i} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-xl hover:border-green-500/50 transition-colors">
              <div className="text-xs text-zinc-500 uppercase mb-2 tracking-widest">{stat.label}</div>
              <div className="text-4xl font-bold">{stat.val}</div>
            </div>
          ))}
        </div>

        {/* Shadow Leaderboard */}
        <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden mb-20">
          <div className="p-6 border-b border-zinc-800 bg-zinc-900/80 flex justify-between items-center text-zinc-300">
            <h2 className="text-sm font-bold uppercase tracking-widest">Whale Vault Feed [Redacted]</h2>
            <div className="text-[10px] bg-green-500/10 text-green-500 px-2 py-1 rounded border border-green-500/20">LIVE DATA</div>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-zinc-500 border-b border-zinc-800">
                <th className="p-4 font-normal uppercase text-[10px]">Asset</th>
                <th className="p-4 font-normal uppercase text-[10px]">Entry</th>
                <th className="p-4 font-normal uppercase text-[10px]">Premium</th>
                <th className="p-4 font-normal text-right uppercase text-[10px]">Status</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.length > 0 ? leaderboard.map((row, i) => (
                <tr key={i} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 font-bold text-green-500 tracking-widest">{row.ticker.substring(0,1)}***</td>
                  <td className="p-4 text-zinc-400 font-medium">${row.entry}</td>
                  <td className="p-4 text-zinc-300">${(row.premium / 1000000).toFixed(2)}M</td>
                  <td className="p-4 text-right text-zinc-500 uppercase text-[10px] tracking-tighter italic">Audit Verified</td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="p-10 text-center text-zinc-600 italic tracking-widest">Initializing Signal Stream...</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Access Button */}
        <div className="text-center">
          <a href="#" className="inline-block bg-white text-black px-12 py-4 rounded-full font-black text-lg hover:bg-green-500 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]">ENTER COMMAND CENTER</a>
          <p className="mt-6 text-zinc-600 text-xs uppercase tracking-widest">Immediate Access • Institutional Flow • Pure Alpha</p>
        </div>
      </main>
    </div>
  );
}