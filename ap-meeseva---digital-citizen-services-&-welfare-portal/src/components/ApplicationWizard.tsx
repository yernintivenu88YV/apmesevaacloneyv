import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Upload,
  FileCheck,
  CreditCard,
  QrCode,
  Sparkles,
  Volume2,
  Clock,
  Download,
  Search,
  Check,
  Building,
  User,
  Phone,
  FileText,
  AlertCircle,
} from 'lucide-react';
import { SupportedLanguage, ServiceOrScheme, ApplicationRecord } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';
import { APGovEmblem, APDepartmentBadge, APDigitalGovSeal } from './OfficialLogos';

interface ApplicationWizardProps {
  scheme: ServiceOrScheme;
  currentLang: SupportedLanguage;
  onCancel: () => void;
  onSuccess: (newApp: ApplicationRecord) => void;
  onTrackApp: (appId: string) => void;
  voiceEnabled: boolean;
}

export const ApplicationWizard: React.FC<ApplicationWizardProps> = ({
  scheme,
  currentLang,
  onCancel,
  onSuccess,
  onTrackApp,
  voiceEnabled,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [applicantName, setApplicantName] = useState('M. Venkata Subbaiah (వెంకట సుబ్బయ్య)');
  const [aadhaarNumber, setAadhaarNumber] = useState('5481 9283 7410');
  const [mobileNumber, setMobileNumber] = useState('9848012345');
  const [district, setDistrict] = useState('Guntur');
  const [mandal, setMandal] = useState('Tenali');
  const [village, setVillage] = useState('Burripalem');

  // Scheme specific inputs
  const [annualIncome, setAnnualIncome] = useState('75000');
  const [landPassbookNo, setLandPassbookNo] = useState('AP-PBB-49120');
  const [surveyNumber, setSurveyNumber] = useState('142/2B');
  const [cropType, setCropType] = useState('Paddy (వరి)');

  // Documents state
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: boolean }>({
    'Aadhaar Card': true,
    'Ration Card / Rice Card': true,
    'Self Declaration': false,
  });

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedAppId, setGeneratedAppId] = useState<string | null>(null);

  const totalSteps = 6;

  const handleDocumentUpload = (docName: string) => {
    setUploadedFiles((prev) => ({ ...prev, [docName]: true }));
    if (voiceEnabled) {
      speech.speak(
        currentLang === 'te' ? `${docName} పత్రం జతచేయబడింది.` : `${docName} attached successfully.`,
        currentLang
      );
    }
  };

  const handleFinalSubmit = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const randomDigits = Math.floor(10000 + Math.random() * 90000);
      const prefix = scheme.isScheme ? 'AP-SCH' : 'AP-SRV';
      const newId = `${prefix}-2026-${randomDigits}`;
      setGeneratedAppId(newId);

      const createdApp: ApplicationRecord = {
        id: newId,
        serviceId: scheme.id,
        applicantName,
        aadhaarNumber: `XXXX-XXXX-${aadhaarNumber.slice(-4)}`,
        mobileNumber: `${mobileNumber.slice(0, 4)}*****`,
        district,
        mandal,
        village,
        status: 'UNDER_REVIEW',
        currentStepIndex: 1,
        submittedAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        timeline: [
          {
            title: {
              te: 'దరఖాస్తు సమర్పించబడింది',
              en: 'Application Submitted',
              hi: 'आवेदन जमा किया गया',
            },
            description: {
              te: 'మీ సేవ పోర్టల్ ద్వారా ఆన్‌లైన్‌లో విజయవంతంగా నమోదైంది.',
              en: 'Submitted online via MeeSeva Portal with acknowledgement receipt.',
              hi: 'पोर्टल पर सफलतापूर्वक पंजीकृत।',
            },
            date: 'Just Now',
            completed: true,
          },
          {
            title: {
              te: 'పత్రాల ప్రాథమిక పరిశీలన',
              en: 'Document Scrutiny',
              hi: 'दस्तावेजों का सत्यापन',
            },
            description: {
              te: 'ఆధార్ మరియు నివాస పత్రాలు సరిచూడబడుతున్నాయి.',
              en: 'Scrutiny of submitted documents by Mandal team.',
              hi: 'दस्तावेजों की जांच जारी है।',
            },
            date: 'In Progress',
            completed: false,
            current: true,
          },
          {
            title: {
              te: 'క్షేత్రస్థాయి విచారణ (VRO / RI)',
              en: 'Field Verification',
              hi: 'फील्ड सत्यापन',
            },
            description: {
              te: 'గ్రామ సచివాలయ అధికారి క్షేత్రస్థాయి విచారణ.',
              en: 'Verification by Village/Ward Secretariat Officer.',
              hi: 'ग्राम सचिवालय द्वारा सत्यापन।',
            },
            date: 'Pending',
            completed: false,
          },
          {
            title: {
              te: 'అధికారిక ఆమోదం',
              en: 'Approval & Sanction',
              hi: 'स्वीकृति आदेश',
            },
            description: {
              te: 'సంబంధిత తహసీల్దార్ లేదా నోడల్ అధికారి డిజిటల్ ఆమోదం.',
              en: 'Digital signature by Tahsildar / Competent Authority.',
              hi: 'सक्षम प्राधिकारी द्वारा डिजिटल हस्ताक्षर।',
            },
            date: 'Pending',
            completed: false,
          },
          {
            title: {
              te: 'సర్టిఫికేట్ / ప్రయోజనం విడుదల',
              en: 'Certificate Ready / Benefit Disbursed',
              hi: 'प्रमाण पत्र तैयार',
            },
            description: {
              te: 'డిజిటల్ సర్టిఫికేట్ డౌన్‌లోడ్ కోసం సిద్ధం లేదా డీబీటీ ద్వారా బ్యాంక్ ఖాతాలో జమ.',
              en: 'Certificate ready for download or benefit credited via DBT.',
              hi: 'प्रमाण पत्र डाउनलोड के लिए तैयार।',
            },
            date: 'Expected in 3-5 days',
            completed: false,
          },
        ],
        uploadedDocs: Object.keys(uploadedFiles).filter((k) => uploadedFiles[k]),
      };

      onSuccess(createdApp);
      setIsProcessing(false);
      setCurrentStep(6);

      if (voiceEnabled) {
        const successMsg =
          currentLang === 'te'
            ? `అభినందనలు! మీ దరఖాస్తు విజయవంతంగా సమర్పించబడింది. మీ అప్లికేషన్ నంబర్ ${newId}.`
            : `Congratulations! Your application has been submitted successfully with reference number ${newId}.`;
        speech.speak(successMsg, currentLang);
      }
    }, 1200);
  };

  return (
    <div id="application-wizard-container" className="max-w-4xl mx-auto px-4 py-8">
      {/* Top Breadcrumb & Service Info */}
      <div className="bg-emerald-900 text-white rounded-3xl p-5 sm:p-7 shadow-lg mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="shrink-0 p-1 bg-white/10 rounded-2xl">
            <APGovEmblem size={48} variant="white" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
              <Building size={14} />
              <span>{scheme.department[currentLang]}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black">{scheme.name[currentLang]}</h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1">
              {scheme.simpleExplanation[currentLang]}
            </p>
          </div>
        </div>

        <div className="text-right sm:text-right shrink-0 self-end sm:self-center">
          <span className="text-xs text-emerald-300 block">{t.service_fee}</span>
          <span className="text-xl sm:text-2xl font-black text-amber-300">
            {scheme.fee === 0 ? t.free_fee : `₹${scheme.fee}`}
          </span>
        </div>
      </div>

      {/* Progress Steps Header */}
      {currentStep < 6 && (
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-2xl mx-auto mb-2">
            {[
              { s: 1, label: currentLang === 'te' ? 'వివరాలు' : 'Details' },
              { s: 2, label: currentLang === 'te' ? 'ప్రశ్నలు' : 'Specifics' },
              { s: 3, label: currentLang === 'te' ? 'పత్రాలు' : 'Documents' },
              { s: 4, label: currentLang === 'te' ? 'పరిశీలన' : 'Review' },
              { s: 5, label: currentLang === 'te' ? 'చెల్లింపు' : 'Payment' },
            ].map((st) => (
              <div key={st.s} className="flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                    currentStep === st.s
                      ? 'bg-emerald-700 text-white ring-4 ring-emerald-100 shadow-md'
                      : currentStep > st.s
                      ? 'bg-emerald-100 text-emerald-900 font-bold'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {currentStep > st.s ? '✓' : st.s}
                </div>
                <span
                  className={`text-[11px] font-semibold hidden sm:inline ${
                    currentStep === st.s ? 'text-emerald-900 font-bold' : 'text-slate-500'
                  }`}
                >
                  {st.label}
                </span>
              </div>
            ))}
          </div>
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden max-w-2xl mx-auto">
            <div
              className="bg-emerald-600 h-full transition-all duration-300"
              style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* STEP 1: Applicant Profile Details */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <User size={20} className="text-emerald-700" />
              <span>{currentLang === 'te' ? '1. దరఖాస్తుదారుడి వ్యక్తిగత వివరాలు' : '1. Applicant Personal Details'}</span>
            </h3>
            <span className="text-xs text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Aadhaar E-KYC Linked
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.applicant_name} *
              </label>
              <input
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.aadhaar_number} *
              </label>
              <input
                type="text"
                value={aadhaarNumber}
                onChange={(e) => setAadhaarNumber(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.mobile_number} *
              </label>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.district} *
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 bg-white"
              >
                <option value="Visakhapatnam">Visakhapatnam (విశాఖపట్నం)</option>
                <option value="Guntur">Guntur (గుంటూరు)</option>
                <option value="NTR District">NTR District (విజయవాడ)</option>
                <option value="Tirupati">Tirupati (తిరుపతి)</option>
                <option value="Kurnool">Kurnool (కర్నూలు)</option>
                <option value="YSR Kadapa">YSR Kadapa (వైఎస్సార్ కడప)</option>
                <option value="East Godavari">East Godavari (తూర్పు గోదావరి)</option>
                <option value="Anantapur">Anantapur (అనంతపురం)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.mandal} *
              </label>
              <input
                type="text"
                value={mandal}
                onChange={(e) => setMandal(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                {t.village} *
              </label>
              <input
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={onCancel}
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm"
            >
              {t.cancel_btn}
            </button>
            <button
              onClick={() => setCurrentStep(2)}
              className="px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base flex items-center gap-2 shadow-md active:scale-95"
            >
              <span>{currentLang === 'te' ? 'తర్వాత వివరాలు' : 'Next Step'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Scheme Specific Questions */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6 animate-fade-in">
          <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
            {currentLang === 'te' ? '2. పథకం/సేవ ప్రత్యేక వివరాలు' : '2. Service Specific Information'}
          </h3>

          {scheme.id === 'income_certificate' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  కుటుంబ వార్షిక ఆదాయం (రూపాయలలో) *
                </label>
                <input
                  type="number"
                  value={annualIncome}
                  onChange={(e) => setAnnualIncome(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  సర్టిఫికెట్ దేనికోసం కావాలి? (Purpose) *
                </label>
                <select className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900 bg-white">
                  <option>ప్రభుత్వ సంక్షేమ పథకాల కోసం (Welfare Schemes)</option>
                  <option>పిల్లల విద్యా ఫీజు రీయింబర్స్‌మెంట్ కోసం (Education Fee Re-imbursement)</option>
                  <option>బ్యాంక్ రుణం కోసం (Bank Loan)</option>
                  <option>ఉద్యోగ దరఖాస్తు కోసం (Job Application)</option>
                </select>
              </div>
            </div>
          )}

          {scheme.id === 'rythu_bharosa' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  పట్టాదారు పాస్‌బుక్ నంబర్ (Passbook No) *
                </label>
                <input
                  type="text"
                  value={landPassbookNo}
                  onChange={(e) => setLandPassbookNo(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  సర్వే నంబర్ (Survey Number) *
                </label>
                <input
                  type="text"
                  value={surveyNumber}
                  onChange={(e) => setSurveyNumber(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  ప్రస్తుత సాగు పంట (Current Crop) *
                </label>
                <input
                  type="text"
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>
            </div>
          )}

          {scheme.id !== 'income_certificate' && scheme.id !== 'rythu_bharosa' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  దరఖాస్తు కారణం / వివరాలు *
                </label>
                <textarea
                  rows={3}
                  defaultValue="Family resident verification and benefit sanction request."
                  className="w-full p-3 rounded-xl border border-slate-300 font-medium text-slate-900"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span>{currentLang === 'te' ? 'వెనుకకు' : 'Back'}</span>
            </button>
            <button
              onClick={() => setCurrentStep(3)}
              className="px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base flex items-center gap-2 shadow-md active:scale-95"
            >
              <span>{currentLang === 'te' ? 'పత్రాల అప్‌లోడ్' : 'Next Step (Upload Docs)'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Document Uploads */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Upload size={20} className="text-emerald-700" />
              <span>{currentLang === 'te' ? '3. అవసరమైన పత్రాలను జతచేయండి' : '3. Attach Required Documents'}</span>
            </h3>
            <span className="text-xs text-slate-500 font-semibold">PDF, JPG up to 5MB</span>
          </div>

          <div className="space-y-3">
            {scheme.documentsRequired.map((doc, idx) => {
              const docLabel = doc[currentLang];
              const isUploaded = uploadedFiles[doc.en] || uploadedFiles[doc.te] || idx === 0;

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 ${
                    isUploaded
                      ? 'border-emerald-500 bg-emerald-50/60'
                      : 'border-dashed border-slate-300 hover:border-slate-400 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                        isUploaded ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isUploaded ? <Check size={20} /> : <FileText size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-slate-900">{docLabel}</h4>
                      <p className="text-xs text-slate-500 font-medium">
                        {isUploaded
                          ? '✓ Verified & Attached from Aadhaar / Rice Card Database'
                          : 'Click button on right to upload file or take photo'}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDocumentUpload(doc.en)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      isUploaded
                        ? 'bg-emerald-200 text-emerald-900'
                        : 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-xs'
                    }`}
                  >
                    {isUploaded
                      ? currentLang === 'te' ? 'జతచేయబడింది ✓' : 'Attached ✓'
                      : currentLang === 'te' ? 'ఫైల్ ఎంచుకోండి 📤' : 'Upload File 📤'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(2)}
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span>{currentLang === 'te' ? 'వెనుకకు' : 'Back'}</span>
            </button>
            <button
              onClick={() => setCurrentStep(4)}
              className="px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base flex items-center gap-2 shadow-md active:scale-95"
            >
              <span>{currentLang === 'te' ? 'పరిశీలన (Review)' : 'Next (Review)'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Review Summary */}
      {currentStep === 4 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <FileCheck size={20} className="text-emerald-700" />
              <span>{currentLang === 'te' ? '4. వివరాల తుది పరిశీలన (Review Summary)' : '4. Final Review'}</span>
            </h3>
            <button
              onClick={() =>
                speech.speak(
                  currentLang === 'te'
                    ? `మీరు సమర్పించబోయే వివరాలు: దరఖాస్తుదారుడు ${applicantName}, మండలం ${mandal}, జిల్లా ${district}. అన్నీ సరైనవి అయితే కొనసాగించండి.`
                    : `Please review your details for ${applicantName} in ${district} district.`,
                  currentLang
                )
              }
              className="p-2 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-1 border border-emerald-200"
            >
              <Volume2 size={16} />
              <span>{t.listen_btn}</span>
            </button>
          </div>

          {/* Simple plain summary box */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm font-medium leading-relaxed">
            {currentLang === 'te'
              ? 'ఈ దరఖాస్తు ఆన్‌లైన్‌లో సమర్పించబడిన వెంటనే మీ మొబైల్ నంబర్‌కు అక్నాలెడ్జ్‌మెంట్ SMS వస్తుంది. గ్రామ సచివాలయ అధికారి క్షేత్రస్థాయి విచారణ చేసి ఆమోదిస్తారు.'
              : 'Once submitted, an acknowledgement SMS will be sent to your mobile. The Village Secretariat officer will verify and approve the application.'}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <div>
              <span className="text-xs text-slate-500 font-bold block">{t.applicant_name}</span>
              <span className="font-bold text-slate-900">{applicantName}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block">{t.aadhaar_number}</span>
              <span className="font-bold text-slate-900">{aadhaarNumber}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block">{t.mobile_number}</span>
              <span className="font-bold text-slate-900">{mobileNumber}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block">
                {t.district} / {t.mandal}
              </span>
              <span className="font-bold text-slate-900">
                {district}, {mandal} - {village}
              </span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block">{t.processing_time}</span>
              <span className="font-bold text-slate-900">{scheme.processingTime[currentLang]}</span>
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold block">{t.service_fee}</span>
              <span className="font-bold text-emerald-700">
                {scheme.fee === 0 ? t.free_fee : `₹${scheme.fee}`}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(3)}
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              <span>{currentLang === 'te' ? 'సవరించండి' : 'Edit'}</span>
            </button>
            <button
              onClick={() => setCurrentStep(5)}
              className="px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base flex items-center gap-2 shadow-md active:scale-95"
            >
              <span>{currentLang === 'te' ? 'చెల్లింపు & సమర్పణ' : 'Next (Payment)'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Payment (Free or ₹35) */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200 space-y-6 animate-fade-in">
          <h3 className="text-xl font-black text-slate-900 border-b border-slate-100 pb-3">
            {currentLang === 'te' ? '5. ఫీజు చెల్లింపు & ధ్రువీకరణ' : '5. Fee Payment & Submission'}
          </h3>

          {scheme.fee === 0 ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center space-y-2">
              <span className="text-4xl">🎉</span>
              <h4 className="text-xl font-black text-emerald-950">
                {currentLang === 'te' ? 'ఈ సంక్షేమ పథకానికి ఎటువంటి రుసుము లేదు' : 'No Fee for this Welfare Scheme'}
              </h4>
              <p className="text-sm font-medium text-emerald-800">
                {currentLang === 'te'
                  ? 'ప్రభుత్వ మార్గదర్శకాల ప్రకారం ఈ సేవ ప్రజలకు 100% ఉచితంగా అందించబడుతుంది.'
                  : 'This welfare scheme is 100% free of charge for citizens.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-xs text-amber-900 font-bold block">మీ సేవ సేవా రుసుము (MeeSeva User Charge)</span>
                  <span className="text-2xl font-black text-amber-950">₹{scheme.fee}.00</span>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-white px-3 py-1.5 rounded-xl border border-amber-300">
                  Govt Authorized
                </span>
              </div>

              {/* Payment Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm text-center flex flex-col items-center gap-2 ${
                    paymentMethod === 'upi'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <QrCode size={24} className="text-emerald-700" />
                  <span>UPI / PhonePe / GPay QR</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm text-center flex flex-col items-center gap-2 ${
                    paymentMethod === 'card'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <CreditCard size={24} className="text-emerald-700" />
                  <span>Debit / ATM Card</span>
                </button>

                <button
                  onClick={() => setPaymentMethod('wallet')}
                  className={`p-4 rounded-2xl border-2 font-bold text-sm text-center flex flex-col items-center gap-2 ${
                    paymentMethod === 'wallet'
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <Building size={24} className="text-emerald-700" />
                  <span>Net Banking / Wallet</span>
                </button>
              </div>

              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
                  <div className="w-28 h-28 bg-white p-2 rounded-xl border border-slate-300 shadow-xs flex items-center justify-center">
                    <QrCode size={80} className="text-slate-800" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">Scan UPI QR to Pay ₹{scheme.fee}</h5>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Open PhonePe, Google Pay or Paytm and scan to pay instantly.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => setCurrentStep(4)}
              className="px-6 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm"
            >
              {t.cancel_btn}
            </button>

            <button
              id="final-submit-application-btn"
              disabled={isProcessing}
              onClick={handleFinalSubmit}
              className="px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base shadow-lg flex items-center gap-2 active:scale-95 disabled:opacity-50"
            >
              {isProcessing ? (
                <span>{currentLang === 'te' ? 'సమర్పిస్తున్నాము...' : 'Submitting...'}</span>
              ) : (
                <>
                  <CheckCircle size={20} />
                  <span>{currentLang === 'te' ? 'దరఖాస్తు సమర్పించండి (Submit Now)' : 'Confirm & Submit Application'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: Success & Acknowledgement Screen */}
      {currentStep === 6 && generatedAppId && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border-2 border-emerald-500 text-center space-y-6 animate-fade-in relative overflow-hidden">
          <div className="flex items-center justify-center gap-4">
            <APGovEmblem size={64} />
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-inner">
              <CheckCircle size={40} className="animate-bounce" />
            </div>
            <APDigitalGovSeal size={64} />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold text-xs mb-2 border border-emerald-300">
              <span>✓ Official Government of Andhra Pradesh Acknowledgement</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              {currentLang === 'te' ? 'దరఖాస్తు విజయవంతంగా సమర్పించబడింది!' : 'Application Submitted Successfully!'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 font-medium mt-1">
              {currentLang === 'te'
                ? 'మీ రసీదు నంబర్ క్రింద ఇవ్వబడింది. ఈ నంబర్ ద్వారా ఎప్పుడైనా స్టేటస్ తెలుసుకోవచ్చు.'
                : 'Your official application reference number has been generated.'}
            </p>
          </div>

          {/* Reference ID Banner */}
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-900 text-white max-w-md mx-auto shadow-md">
            <span className="text-xs uppercase tracking-widest text-emerald-200 font-bold block mb-1">
              {t.application_id_label}
            </span>
            <span className="text-2xl sm:text-3xl font-black text-amber-300 tracking-wider">
              {generatedAppId}
            </span>
          </div>

          {/* SMS Notification simulation banner */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 max-w-lg mx-auto text-left text-xs font-medium text-slate-700 flex items-center gap-3">
            <Phone size={18} className="text-emerald-700 shrink-0" />
            <div>
              <span className="font-bold text-slate-900 block">SMS Sent to {mobileNumber}</span>
              <span>"Dear Citizen, your AP MeeSeva Application {generatedAppId} for {scheme.name.en} is received."</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => {
                alert(`Official MeeSeva Acknowledgement Slip for ${generatedAppId} downloaded.`);
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border-2 border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-sm flex items-center justify-center gap-2"
            >
              <Download size={18} />
              <span>{currentLang === 'te' ? 'రసీదు డౌన్‌లోడ్ (PDF Receipt)' : 'Download Acknowledgement PDF'}</span>
            </button>

            <button
              onClick={() => onTrackApp(generatedAppId)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <Search size={18} />
              <span>{currentLang === 'te' ? 'ఇప్పుడే స్టేటస్ ట్రాక్ చేయండి' : 'Track Status Now'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
