import { Download, FileText } from 'lucide-react';
import { DOWNLOADS } from '../data.js';
import type { Language } from './Header';

interface DownloadsSectionProps {
  lang: Language;
  copy: {
    kicker: string;
    title: string;
    subtitle: string;
    downloadBtn: string;
  };
}

export function DownloadsSection({ lang, copy }: DownloadsSectionProps) {
  return (
    <section
      id="downloads"
      className="scroll-mt-16 py-14 md:py-24 blueprint-grid border-b border-[#0E777F]/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-[#C4371F] mb-2">{copy.kicker}</p>
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#063A3F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            {copy.title}
          </h2>
          <p className="text-[#2E3D40] text-base leading-relaxed">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DOWNLOADS.map((doc) => (
            <div
              key={doc.id}
              className="bg-gradient-to-br from-[#042327] to-[#063A3F] text-white border border-[#0E777F]/45 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/15">
                  <div className="inline-flex items-center gap-2 text-[#FFB4A6]">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                    <span className="text-xs font-mono font-bold">{doc.format}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#CBE3E7] tabular-nums">
                    {doc.meta[lang]}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                  {doc.title[lang]}
                </h3>
                <p className="text-sm text-[#DAEEF3] leading-relaxed">{doc.desc[lang]}</p>
              </div>

              <a
                href={doc.fileUrl}
                download={doc.fileName}
                className="w-full min-h-[44px] px-4 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#DC4429] hover:bg-[#BF351D] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.downloadBtn}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
