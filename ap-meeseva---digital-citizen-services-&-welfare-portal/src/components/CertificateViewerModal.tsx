import React from 'react';
import { X, Download, Printer, ShieldCheck, QrCode, CheckCircle2 } from 'lucide-react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { APGovEmblem, MeeSevaOfficialLogo, APDigitalGovSeal } from './OfficialLogos';

interface CertificateViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicationId: string;
  applicantName: string;
  district: string;
  mandal: string;
  serviceName: string;
  currentLang: SupportedLanguage;
}

export const CertificateViewerModal: React.FC<CertificateViewerModalProps> = ({
  isOpen,
  onClose,
  applicationId,
  applicantName,
  district,
  mandal,
  serviceName,
  currentLang,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="certificate-viewer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 border-4 border-emerald-800 relative my-8 text-slate-900">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-500"
          aria-label="Close"
        >
          <X size={22} />
        </button>

        {/* Certificate Decorative Border */}
        <div className="border-2 border-emerald-700/60 p-6 sm:p-8 rounded-2xl relative bg-emerald-50/20">
          {/* AP Seal & Header */}
          <div className="text-center pb-4 border-b-2 border-emerald-800 flex flex-col items-center">
            <div className="mb-2 hover:scale-105 transition-transform">
              <APGovEmblem size={72} />
            </div>
            <h2 className="text-lg sm:text-xl font-black text-emerald-950 uppercase tracking-wide">
              Government of Andhra Pradesh
            </h2>
            <div className="flex items-center justify-center gap-2 mt-0.5">
              <h3 className="text-sm sm:text-base font-bold text-slate-800">
                Revenue Department — MeeSeva Citizen Services
              </h3>
            </div>
            <p className="text-xs text-emerald-800 font-bold mt-0.5">
              ఆంధ్రప్రదేశ్ ప్రభుత్వం — రెవెన్యూ శాఖ • మీ సేవ ధ్రువీకరణ పత్రం
            </p>
          </div>

          {/* Certificate Title */}
          <div className="text-center my-5">
            <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
              Official Electronic Certificate
            </span>
            <h4 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
              {serviceName || 'INCOME & RESIDENCE CERTIFICATE'}
            </h4>
            <p className="text-xs font-bold text-slate-600">
              Application Ref No: <span className="text-emerald-900 font-black">{applicationId}</span>
            </p>
          </div>

          {/* Body content */}
          <div className="space-y-4 text-xs sm:text-sm text-slate-800 leading-relaxed bg-white/80 p-4 rounded-xl border border-slate-200">
            <p>
              This is to certify that Sri/Smt <strong>{applicantName}</strong>, resident of{' '}
              <strong>{mandal} Mandal</strong>, <strong>{district} District</strong>, Andhra Pradesh has been
              verified through official field enquiry by the Village Revenue Officer (VRO) and Revenue
              Inspector (RI).
            </p>
            <p>
              The total annual income of the family from all sources is assessed as{' '}
              <strong>₹75,000/- (Rupees Seventy Five Thousand Only)</strong> per annum.
            </p>
            <p>
              This certificate is issued digitally in accordance with the AP Electronic Delivery of Citizen
              Services Act and does not require a physical ink signature.
            </p>
          </div>

          {/* Digital Signature & Verification Box with Official AP Seal */}
          <div className="mt-6 pt-4 border-t border-slate-300 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white p-1 rounded-lg border border-slate-300 flex items-center justify-center shadow-2xs">
                <QrCode size={56} className="text-slate-800" />
              </div>
              <div className="text-[11px] text-slate-600">
                <span className="font-bold text-slate-900 block">Scan to Verify</span>
                <span className="text-emerald-800 font-mono text-[10px]">https://ap.meeseva.gov.in/verify</span>
              </div>
            </div>

            {/* Official Digital Seal */}
            <div className="flex items-center gap-3">
              <APDigitalGovSeal size={68} className="drop-shadow-xs" />
              <div className="text-right">
                <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-lg border border-emerald-300 mb-1 shadow-2xs">
                  <ShieldCheck size={14} />
                  <span>Digitally Signed by Tahsildar</span>
                </div>
                <div className="text-xs font-black text-slate-900">{mandal} Mandal, {district}</div>
                <div className="text-[10px] text-slate-500 font-medium">Date: {new Date().toLocaleDateString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={() => window.print()}
            className="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-1.5"
          >
            <Printer size={16} />
            <span>Print</span>
          </button>
          <button
            onClick={() => {
              alert(`Official PDF Certificate downloaded for ${applicationId}`);
            }}
            className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center gap-1.5"
          >
            <Download size={16} />
            <span>Download Official PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
