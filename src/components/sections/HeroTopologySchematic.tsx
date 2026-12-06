import React, { useState, useEffect } from 'react';
import {
  Code2,
  Layers,
  ShieldCheck,
  Network,
  ArrowUpRight,
  Activity,
  Lock,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

interface HeroTopologySchematicProps {
  onNavigate: (path: string) => void;
}

const architectureLayers = [
  {
    id: 'layer-software',
    code: 'LAYER 01 // CUSTOM SOFTWARE & APIs',
    title: 'Software Engineering & Digital Platforms',
    status: 'PRODUCTION READY',
    route: '/services/software-engineering-development',
    icon: Code2,
    description:
      'Bespoke web, mobile, desktop, and API architectures engineered in TypeScript, React, Laravel, Node.js, and Python.',
    nodes: [
      { label: 'Web & Mobile Apps', meta: 'React / TypeScript / PWA', state: 'Optimal' },
      { label: 'REST & Webhook APIs', meta: 'Payment & SMS Gateways', state: 'Encrypted' },
      { label: 'Relational Ledgers', meta: 'PostgreSQL / MySQL ACID', state: 'Verified' },
    ],
    telemetry: [
      { key: 'ARCHITECTURE', val: 'Modular / API-First' },
      { key: 'SECURITY STANDARD', val: 'OWASP + RBAC' },
      { key: 'RESILIENCE', val: 'Offline-Capable Sync' },
    ],
  },
  {
    id: 'layer-bms',
    code: 'LAYER 02 // BUSINESS SYSTEMS & SAAS',
    title: 'Enterprise Management Ecosystem',
    status: '12 CONFIGURABLE MODULES',
    route: '/products',
    icon: Layers,
    description:
      'Pre-engineered business management systems for CRM, Property, Schools, POS, Fuel Stations, Inventory, HR, and Bulk SMS.',
    nodes: [
      { label: 'RAM Property & School', meta: 'Automated Billing & SMS', state: 'Available' },
      { label: 'RAM POS & Inventory', meta: 'Barcode & Multi-Warehouse', state: 'Available' },
      { label: 'RAM CRM & Fuel', meta: 'Pipelines & Wet-Stock Audit', state: 'Active' },
    ],
    telemetry: [
      { key: 'CURRENCY ENGINE', val: 'UGX / USD Multi-Ledger' },
      { key: 'AUDIT TRAIL', val: 'Immutable User Logs' },
      { key: 'NOTIFICATIONS', val: 'Integrated Bulk SMS' },
    ],
  },
  {
    id: 'layer-cyber',
    code: 'LAYER 03 // CLOUD, DEVOPS & CYBERSECURITY',
    title: 'Zero-Trust Security & Cloud Resilience',
    status: 'DEFENSE-IN-DEPTH',
    route: '/services/cybersecurity',
    icon: ShieldCheck,
    description:
      'Authorized vulnerability assessments, next-gen firewall hardening, Docker cloud deployments, SPF/DKIM/DMARC email, and 3-2-1 backups.',
    nodes: [
      { label: 'Perimeter & Endpoints', meta: 'Firewall ACLs + MFA + EDR', state: 'Hardened' },
      { label: '3-2-1 Backup Vault', meta: 'Local + Encrypted Off-Site', state: 'Protected' },
      { label: 'Corporate Cloud & DNS', meta: 'Docker + TLS 1.3 + DMARC', state: 'Active' },
    ],
    telemetry: [
      { key: 'BACKUP TOPOLOGY', val: '3-2-1 Encrypted' },
      { key: 'TRANSPORT SECURITY', val: 'TLS 1.3 + IPsec VPN' },
      { key: 'IDENTITY GOVERNANCE', val: 'Least-Privilege MFA' },
    ],
  },
  {
    id: 'layer-infra',
    code: 'LAYER 04 // INFRASTRUCTURE, CCTV & ACCESS',
    title: 'Physical Network, Surveillance & Biometrics',
    status: 'ENTERPRISE HARDWARE',
    route: '/services/it-infrastructure-networking',
    icon: Network,
    description:
      'Structured Cat6/Fiber cabling, segmented VLAN switching, Dual-ISP failover, HD PoE CCTV surveillance, and biometric access control.',
    nodes: [
      { label: 'Structured LAN / Wi-Fi', meta: '5-VLAN Isolation + Failover', state: 'Segmented' },
      { label: 'HD IP CCTV & NVR', meta: 'PoE Night-Vision + Mobile VMS', state: 'Recording' },
      { label: 'Biometric Access & HR', meta: 'Face / Finger Maglocks', state: 'Armed' },
    ],
    telemetry: [
      { key: 'WAN REDUNDANCY', val: 'Dual-ISP Auto-Failover' },
      { key: 'VIDEO RETENTION', val: 'H.265+ 30–90 Day Sizing' },
      { key: 'LIFE SAFETY', val: 'Fire Fail-Safe Compliant' },
    ],
  },
];

export const HeroTopologySchematic: React.FC<HeroTopologySchematicProps> = ({
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % architectureLayers.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeLayer = architectureLayers[activeIndex];
  const ActiveIcon = activeLayer.icon;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative rounded-2xl bg-[#071426]/95 border border-[#1E293B] shadow-2xl overflow-hidden"
    >
      {/* Top Technical Window Bar */}
      <div className="px-4 sm:px-5 py-3 bg-[#050B14] border-b border-[#1E293B] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11px] font-mono-tech uppercase tracking-wider text-[#94A3B8]">
            RAM TECH // MULTIDISCIPLINARY SYSTEM TOPOLOGY
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono-tech text-emerald-300">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span>4 INTEGRATED LAYERS</span>
        </div>
      </div>

      {/* Layer Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#1E293B] bg-[#050B14]/60">
        {architectureLayers.map((layer, idx) => {
          const TabIcon = layer.icon;
          const isSelected = idx === activeIndex;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`p-3 text-left border-r last:border-r-0 border-[#1E293B] transition-all cursor-pointer relative ${
                isSelected
                  ? 'bg-[#0B1B32] text-white'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#0B1B32]/40'
              }`}
            >
              {isSelected && (
                <span className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#2563EB] to-[#06B6D4]" />
              )}
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono-tech text-[#06B6D4]">
                  0{idx + 1}
                </span>
                <TabIcon
                  className={`w-3.5 h-3.5 ${
                    isSelected ? 'text-[#06B6D4]' : 'text-[#64748B]'
                  }`}
                />
              </div>
              <div className="text-xs font-display font-semibold truncate">
                {layer.title.split('&')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Layer Blueprint Canvas */}
      <div className="p-5 sm:p-6 space-y-5 bg-arch-grid-dark">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1E293B]">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#06B6D4] shrink-0">
              <ActiveIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#06B6D4]">
                {activeLayer.code}
              </div>
              <h3 className="text-base sm:text-lg font-display font-bold text-white">
                {activeLayer.title}
              </h3>
            </div>
          </div>

          <span className="self-start sm:self-center px-2.5 py-1 rounded text-[10px] font-mono-tech uppercase bg-[#050B14] border border-[#1E293B] text-[#06B6D4]">
            {activeLayer.status}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          {activeLayer.description}
        </p>

        {/* Interconnected Node Schematic */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative">
          {activeLayer.nodes.map((node, i) => (
            <div
              key={node.label}
              className="p-3.5 rounded-xl bg-[#050B14]/90 border border-[#1E293B] hover:border-[#06B6D4]/50 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#94A3B8] mb-2">
                <span>NODE 0{i + 1}</span>
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" />
                  {node.state}
                </span>
              </div>
              <div>
                <div className="text-xs font-display font-bold text-white">
                  {node.label}
                </div>
                <div className="text-[11px] font-mono-tech text-[#06B6D4] mt-0.5">
                  {node.meta}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Telemetry Specification Bar */}
        <div className="p-3.5 rounded-xl bg-[#050B14] border border-[#1E293B] grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeLayer.telemetry.map((spec) => (
            <div key={spec.key} className="border-l-2 border-[#2563EB] pl-2.5">
              <div className="text-[10px] font-mono-tech text-[#64748B] uppercase">
                {spec.key}
              </div>
              <div className="text-xs font-mono-tech text-white font-medium mt-0.5">
                {spec.val}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="pt-1 flex items-center justify-between text-xs">
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[#94A3B8]">
            <Lock className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Security-First Enterprise Architecture</span>
          </div>
          <a href={activeLayer.route}
            className="inline-flex items-center gap-1 font-mono-tech text-[#06B6D4] hover:text-white transition-colors cursor-pointer"
          >
            <span>Inspect Layer Specs</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Bottom Inter-System Bus Indicator */}
      <div className="px-5 py-2.5 bg-[#050B14] border-t border-[#1E293B] flex items-center justify-between text-[11px] font-mono-tech text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>UNIFIED BUS: SOFTWARE • SAAS • CLOUD • INFRASTRUCTURE</span>
        </span>
        <span className="text-[#94A3B8]">UGANDA • AFRICA • GLOBAL</span>
      </div>
    </div>
  );
};
