import { Download, ExternalLink, FileText, Maximize2 } from 'lucide-react';
import SectionTitle from './SectionTitle';
import SectionShell from './SectionShell';
import MasterPlanViewer from './MasterPlanViewer';
import { getProjectImageSrc } from '@/lib/project-image';

export default function MasterPlanSection({ project }) {
  const planUrl = getProjectImageSrc('/docs/Layout.pdf');

  return (
    <SectionShell id="master-plan" dark>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <SectionTitle
            label="THE 90-ACRE MASTER PLAN"
            title="Explore the Central Park layout."
            description="See the supplied layout plan for the full township. Open the PDF for a closer look or download it to review later."
            light
          />

          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.16em] text-white/55 lg:pb-2">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-ssp-gold/35 bg-ssp-gold/10 text-ssp-gold">
              <FileText size={19} aria-hidden="true" />
            </span>
            Supplied layout plan
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#F4F2EA] shadow-[0_30px_100px_-35px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col gap-5 border-b border-[#163D32]/10 bg-white px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#163D32] text-[#E5C98F]">
                <FileText size={21} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#85652F]">Central Park · Layout</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#163D32]">90-acre township plan</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`${planUrl}#view=FitH`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-[#163D32]/20 px-4 py-2 text-sm font-semibold text-[#163D32] transition-colors hover:border-[#163D32] hover:bg-[#163D32]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B]"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Open full plan
              </a>
              <a
                href={planUrl}
                download="CentralPark-90-acre-layout.pdf"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-[#C6A15B] px-4 py-2 text-sm font-bold text-[#10251F] transition-colors hover:bg-[#E5C98F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163D32]"
              >
                <Download size={16} aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>

          <div className="bg-[#1B2924] p-2 sm:p-4">
            <iframe
              src={`${planUrl}#view=FitH&toolbar=1&navpanes=0`}
              title={`${project.title} 90-acre layout plan PDF`}
              className="h-[62vh] min-h-[420px] w-full rounded-lg bg-white sm:h-[72vh] sm:min-h-[560px] lg:h-[78vh] lg:min-h-[640px]"
            />
          </div>

          <div className="flex flex-col gap-2 border-t border-[#163D32]/10 bg-white px-5 py-4 text-xs leading-5 text-gray-600 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <span>Use the document controls to zoom or move around the plan.</span>
            <span>Confirm the current sanctioned drawing and project details with the team.</span>
          </div>
        </div>

        <details className="group mt-6 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-white/80 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-ssp-gold [&::-webkit-details-marker]:hidden">
            <span>Open the quick image preview</span>
            <Maximize2 size={17} className="shrink-0 text-ssp-gold transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <div className="border-t border-white/10 p-3 sm:p-6">
            <MasterPlanViewer plan={project.masterPlan} />
          </div>
        </details>
      </div>
    </SectionShell>
  );
}
