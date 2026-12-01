import { useState } from 'react';
import { MessageSquare, Database, Bot, CheckCircle2 } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'lead',
    name: '01 // WhatsApp & CRM Otomasyonu',
    channel: 'WhatsApp Webhook',
    userMessage: 'Merhaba, bayilerimiz için sipariş portalı ve Logo ERP ile anlık stok/cari entegrasyonu kurmak istiyoruz. Süreç nasıl işliyor?',
    aiClassification: 'Niyet: "erp_api_ve_bayi_portali" • Güven: 0.98',
    dbAction: 'CRM: Yeni Nitelikli Talep oluşturuldu • Etiket: ERP Entegrasyonu',
    botReply: 'Merhaba! NEV DİJİTAL olarak mevcut ERP ve muhasebe sisteminizle çift yönlü API köprüsü kurup size özel B2B bayi sipariş ekranını 3–4 haftada devreye alıyoruz. 1 iş gününde ücretsiz sistem röntgeni çıkarabilmemiz için mevcut yazılım yapınızı paylaşabilir misiniz?',
    latency: '1.14s',
    tokens: '148 tokens'
  },
  {
    id: 'booking',
    name: '02 // Otomatik Randevu & Takvim',
    channel: 'Web & WhatsApp Akışı',
    userMessage: 'Yarın saat 14:00 için teknik sistem analizi toplantısı planlayabilir miyiz?',
    aiClassification: 'Niyet: "toplanti_planlama" • Slot: { gun: "Yarın", saat: "14:00" }',
    dbAction: 'Google Calendar API: Slot doğrulandı (BOŞ) • CRM kaydı güncellendi',
    botReply: 'Uygunluk doğrulandı. Yarın saat 14:00 için teknik sistem analizi görüşmeniz rezerve edildi. Toplantı bağlantısı ve ön inceleme formu WhatsApp üzerinden iletildi.',
    latency: '0.89s',
    tokens: '92 tokens'
  },
  {
    id: 'support',
    name: '03 // ERP & Muhasebe API Köprüsü',
    channel: 'Sistem Webhook Olayı',
    userMessage: 'Mevcut muhasebe ve depo programlarımızla (Logo / Paraşüt / Mikro) çift yönlü çalışabilir misiniz?',
    aiClassification: 'Niyet: "entegrasyon_sorgusu" • Modül: "erp_sync_connector"',
    dbAction: 'API Gateway: Stok, fatura ve cari bakiye senkronizasyonu aktif',
    botReply: 'Evet. NEV DİJİTAL entegrasyon katmanı REST API, SOAP ve Webhook destekleyen Logo, Paraşüt, Mikro, Nebim ve özel veritabanlarıyla çift yönlü ve hatasız senkronize çalışır.',
    latency: '0.96s',
    tokens: '118 tokens'
  }
];

export default function LiveAutomationFlow() {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const scenario = SCENARIOS[activeScenarioIndex];

  return (
    <div className="w-full rounded-3xl overflow-hidden border border-white/15 bg-[#0B1528] text-white shadow-2xl">
      {/* Terminal Title Bar */}
      <div className="px-4 py-3.5 bg-[#070E1C] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-mono text-xs text-white font-semibold tracking-wide">
            NEV-ENGINE // CANLI OTOMASYON SİMÜLATÖRÜ
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-400">
          <span className="text-emerald-400">SLA: 200 OK</span>
          <span>•</span>
          <span>Gecikme: {scenario.latency}</span>
        </div>
      </div>

      {/* Scenario Tabs */}
      <div className="px-3 pt-3 pb-2.5 border-b border-white/10 bg-[#0D1A30] flex flex-wrap gap-2">
        {SCENARIOS.map((s, idx) => {
          const isActive = idx === activeScenarioIndex;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveScenarioIndex(idx)}
              className={`font-mono text-[11px] px-3 py-1.5 rounded-lg transition-colors text-left flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-[#FFD23F] text-[#0F172A] font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>

      {/* Blueprint Visualizer Content */}
      <div className="p-5 sm:p-6 space-y-4 font-sans text-sm">
        {/* Step 1: Ingress */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
              [ADIM 1] Girdi Kanalı: {scenario.channel}
            </span>
            <span className="font-mono text-[10px] text-slate-400">T+0.00s</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#132238] border border-white/10 flex items-start gap-3">
            <MessageSquare className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed text-xs sm:text-sm text-slate-100 font-light">
              &ldquo;{scenario.userMessage}&rdquo;
            </p>
          </div>
        </div>

        {/* Step 2: Processing & Reasoning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-[#0F1D33] border border-white/10 space-y-1.5">
            <span className="font-mono text-[11px] text-slate-400 uppercase flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-[#FFD23F]" />
              [ADIM 2] Semantik Niyet Analizi
            </span>
            <p className="font-mono text-[11px] text-sky-300 leading-relaxed">
              {scenario.aiClassification}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0F1D33] border border-white/10 space-y-1.5">
            <span className="font-mono text-[11px] text-slate-400 uppercase flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              [ADIM 3] Veritabanı &amp; Entegrasyon
            </span>
            <p className="font-mono text-[11px] text-emerald-300 leading-relaxed">
              {scenario.dbAction}
            </p>
          </div>
        </div>

        {/* Step 3: Outbound Response */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              [ADIM 4] İletilen Otomatik Yanıt
            </span>
            <span className="font-mono text-[10px] text-emerald-400">Tamamlandı: {scenario.latency}</span>
          </div>
          <div className="p-4 rounded-xl bg-[#132238] border border-[#FFD23F]/30 leading-relaxed text-xs sm:text-sm">
            <p className="text-slate-100 font-light">
              {scenario.botReply}
            </p>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
          <span>Çekirdek: NEV-Orchestrator v2.0</span>
          <span>{scenario.tokens} • PII Maskeleme Aktif</span>
        </div>
      </div>
    </div>
  );
}
