import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Server, 
  Database, 
  Terminal, 
  Layout, 
  Bell, 
  Shield, 
  Code2, 
  FileText, 
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Mock Data Generator ---
const generateData = () => {
  return Array.from({ length: 20 }, (_, i) => ({
    time: i,
    cpu: 20 + Math.random() * 40,
    memory: 60 + Math.random() * 20,
    disk: 45,
    network: 10 + Math.random() * 80
  }));
};

// --- Components ---

const CodeBlock = ({ code, filename }: { code: string; filename: string }) => (
  <div className="bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden my-4">
    <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50">
      <div className="flex items-center gap-2">
        <FileText className="w-4 h-4 text-zinc-400" />
        <span className="text-sm font-mono text-zinc-300">{filename}</span>
      </div>
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
        <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
      </div>
    </div>
    <pre className="p-4 text-xs font-mono text-zinc-300 overflow-x-auto">
      <code>{code}</code>
    </pre>
  </div>
);

const MetricCard = ({ title, value, unit, trend, data, color }: any) => (
  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl shadow-sm">
    <div className="flex justify-between items-start mb-2">
      <div>
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-bold text-zinc-100">{value}<span className="text-sm font-normal text-zinc-500 ml-1">{unit}</span></h3>
      </div>
      <div className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase", 
        trend > 0 ? "bg-red-900/20 text-red-400" : "bg-emerald-900/20 text-emerald-400"
      )}>
        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
      </div>
    </div>
    <div className="h-16 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={color} stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey={title.toLowerCase()} stroke={color} fillOpacity={1} fill={`url(#grad-${title})`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [metrics, setMetrics] = useState(generateData());

  useEffect(() => {
    const timer = setInterval(() => {
      setMetrics(prev => [...prev.slice(1), {
        time: prev[prev.length - 1].time + 1,
        cpu: 20 + Math.random() * 40,
        memory: 60 + Math.random() * 20,
        disk: 45,
        network: 10 + Math.random() * 80
      }]);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      title: "Architecture & Infrastructure",
      icon: <Server className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="prose prose-invert max-w-none">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity className="text-blue-400" /> The Monitoring Stack
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              In a production environment, we use a tiered monitoring strategy. We don't just "check" if things are up; we collect metrics, visualize patterns, and alert on anomalies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
              <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-lg">
                <h4 className="font-bold text-blue-400 flex items-center gap-2 mb-2">
                  <Database className="w-4 h-4" /> Prometheus
                </h4>
                <p className="text-xs text-zinc-500">A Time Series Database (TSDB) that scrapes metrics via HTTP. It's the "brain" of our monitoring system.</p>
              </div>
              <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-lg">
                <h4 className="font-bold text-purple-400 flex items-center gap-2 mb-2">
                  <Layout className="w-4 h-4" /> Grafana
                </h4>
                <p className="text-xs text-zinc-500">The industry-standard visualization tool. It connects to Prometheus to create beautiful dashboards.</p>
              </div>
              <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-lg">
                <h4 className="font-bold text-orange-400 flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4" /> Node Exporter
                </h4>
                <p className="text-xs text-zinc-500">A daemon running on the server that exposes hardware and kernel metrics (CPU, RAM, Disk) in a format Prometheus understands.</p>
              </div>
              <div className="bg-zinc-900/50 p-4 border border-zinc-800 rounded-lg">
                <h4 className="font-bold text-red-400 flex items-center gap-2 mb-2">
                  <Bell className="w-4 h-4" /> Alertmanager
                </h4>
                <p className="text-xs text-zinc-500">Handles alerts sent by Prometheus, silences, inhibits, aggregates them and sends out notifications (Slack, Email, PagerDuty).</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-zinc-300 font-medium">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>Step 1: Orchestration with Docker Compose</span>
            </div>
            <p className="text-sm text-zinc-500 italic">
              We use Docker Compose to define and run all these services in isolation. This ensures that anyone can replicate our setup with a single command.
            </p>
            <CodeBlock 
              filename="docker-compose.yml"
              code={`services:
  prometheus:
    image: prom/prometheus:latest
    ports: ["9090:9090"]
    volumes: ["./prometheus:/etc/prometheus"]

  node-exporter:
    image: prom/node-exporter:latest
    ports: ["9100:9100"]

  grafana:
    image: grafana/grafana:latest
    ports: ["3000:3000"]
    environment: ["GF_SECURITY_ADMIN_PASSWORD=admin"]`} 
            />
          </div>
        </div>
      )
    },
    {
      title: "Prometheus Configuration",
      icon: <Database className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="prose prose-invert max-w-none">
            <h2 className="text-xl font-bold">Metrics Collection Strategy</h2>
            <p className="text-zinc-400">
              Prometheus doesn't wait for servers to send data; it <strong>scrapes</strong> them. We config how often it checks for new data.
            </p>
          </div>
          
          <CodeBlock 
            filename="prometheus/prometheus.yml"
            code={`global:
  scrape_interval: 5s # High resolution for testing

scrape_configs:
  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']`} 
          />

          <div className="bg-zinc-900/80 border-l-4 border-emerald-500 p-4 rounded">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-emerald-500 shrink-0" />
              <div>
                <p className="font-bold text-zinc-100 text-sm">DevOps Insight: Scrape Intervals</p>
                <p className="text-xs text-zinc-400 mt-1">
                  In production, 15-30 seconds is normal. Use 5 seconds only for critical systems or debugging to avoid high storage overhead and CPU load on the TSDB.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Live Dashboard Preview",
      icon: <Activity className="w-5 h-5" />,
      content: (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Layout className="text-purple-400" /> Infrastructure Real-time Health
            </h2>
            <div className="flex items-center gap-2 text-[10px] uppercase font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Metrics Scrape
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard 
              title="CPU" 
              value={metrics[metrics.length - 1].cpu.toFixed(1)} 
              unit="%" 
              trend={+2.4} 
              data={metrics} 
              color="#3b82f6" 
            />
            <MetricCard 
              title="Memory" 
              value={metrics[metrics.length - 1].memory.toFixed(1)} 
              unit="%" 
              trend={-1.2} 
              data={metrics} 
              color="#a855f7" 
            />
            <MetricCard 
              title="Network" 
              value={metrics[metrics.length - 1].network.toFixed(0)} 
              unit="Mb/s" 
              trend={+15} 
              data={metrics} 
              color="#f59e0b" 
            />
            <MetricCard 
              title="Disk" 
              value="45" 
              unit="%" 
              trend={0} 
              data={metrics} 
              color="#10b981" 
            />
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 h-[300px]">
             <p className="text-xs font-mono text-zinc-500 mb-4 uppercase tracking-widest">Aggregate Traffic Load (PromQL: sum(rate(network_io_total[5m])))</p>
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={metrics}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                 <XAxis dataKey="time" hide />
                 <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
                 <Tooltip 
                   contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', fontSize: '12px' }}
                   itemStyle={{ color: '#e4e4e7' }}
                 />
                 <Line type="monotone" dataKey="cpu" stroke="#3b82f6" strokeWidth={2} dot={false} />
                 <Line type="monotone" dataKey="network" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="5 5" />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />

      {/* Navigation Rail */}
      <nav className="fixed top-0 left-0 right-0 h-16 border-b border-zinc-800/80 bg-black/60 backdrop-blur-xl z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white uppercase">InfraWatch Pro</h1>
            <p className="text-[10px] text-zinc-500 -mt-0.5 font-mono">v1.2.0-STABLE</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="text-[10px] font-bold text-zinc-300 tracking-wider uppercase">Live Session</span>
          </div>
          <button className="text-zinc-400 hover:text-white transition-colors cursor-pointer">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation */}
          <aside className="lg:w-64 shrink-0 space-y-1">
             <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4 pl-3">Learning Path</p>
             {steps.map((step, idx) => (
               <button
                 key={idx}
                 id={`step-nav-${idx}`}
                 onClick={() => setActiveStep(idx)}
                 className={cn(
                   "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative cursor-pointer",
                   activeStep === idx 
                     ? "bg-blue-600/10 text-blue-400 border border-blue-500/20" 
                     : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900"
                 )}
               >
                 {step.icon}
                 <span>{step.title}</span>
                 {activeStep === idx && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute right-3 w-1 h-4 bg-blue-500 rounded-full" 
                    />
                 )}
               </button>
             ))}

             <div className="mt-12 p-4 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-xl">
               <Shield className="w-6 h-6 text-emerald-400 mb-2" />
               <p className="text-xs font-bold text-zinc-100 uppercase mb-1">Resume Tip</p>
               <p className="text-[10px] text-zinc-500 italic pb-2">
                 Mention "Prometheus Alertmanager for proactive failovers."
               </p>
               <div className="h-px bg-zinc-800 my-2" />
               <p className="text-[10px] text-zinc-400">Completion: {Math.round(((activeStep + 1) / steps.length) * 100)}%</p>
               <div className="h-1 bg-zinc-800 rounded-full mt-1.5 overflow-hidden">
                 <motion.div 
                   className="h-full bg-blue-600"
                   initial={{ width: 0 }}
                   animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                 />
               </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-8">
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 px-2 py-1 rounded uppercase tracking-[0.1em]">Module 0{activeStep + 1}</span>
                  <h1 className="text-3xl font-bold text-white mt-3 tracking-tight">{steps[activeStep].title}</h1>
                </div>

                <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
                  {steps[activeStep].content}
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <button 
                    id="prev-btn"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep(s => s - 1)}
                    className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Back to Module 0{activeStep}
                  </button>
                  <button 
                    id="next-btn"
                    onClick={() => setActiveStep(s => Math.min(steps.length - 1, s + 1))}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-all cursor-pointer"
                  >
                    {activeStep === steps.length - 1 ? 'Finish & Export' : 'Next Step'} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </main>

      <footer className="mt-20 border-t border-zinc-800 py-10 px-6 bg-zinc-950">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
             <Code2 className="w-5 h-5 text-zinc-500" />
             <p className="text-xs text-zinc-500">Mentored Project by AI Studio Coding Agent</p>
          </div>
          <div className="flex gap-4">
             <button className="text-xs text-zinc-500 hover:text-white underline underline-offset-4 cursor-pointer">Documentation</button>
             <button className="text-xs text-zinc-500 hover:text-white underline underline-offset-4 cursor-pointer">Privacy Policy</button>
             <button className="text-xs text-zinc-500 hover:text-white underline underline-offset-4 cursor-pointer">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
