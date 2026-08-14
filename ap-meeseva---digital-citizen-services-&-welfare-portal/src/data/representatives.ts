import { APLeader, DistrictRepresentative } from '../types';

export const AP_STATE_LEADERS: APLeader[] = [
  {
    id: 'cm_nara_chandrababu_naidu',
    name: {
      te: 'శ్రీ నారా చంద్రబాబు నాయుడు',
      en: 'Sri Nara Chandrababu Naidu',
      hi: 'श्री नारा चंद्रबाबू नायडू',
    },
    designation: {
      te: 'గౌరవనీయ ముఖ్యమంత్రి, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
      en: 'Hon’ble Chief Minister, Government of Andhra Pradesh',
      hi: 'माननीय मुख्यमंत्री, आंध्र प्रदेश सरकार',
    },
    photoUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80',
    portfolio: {
      te: 'సాధారణ పరిపాలన, శాంతిభద్రతలు, ఐటీ & పరిశ్రమలు, పౌర సేవలు',
      en: 'General Administration, Law & Order, IT & Electronics, Real-time Governance',
      hi: 'सामान्य प्रशासन, कानून एवं व्यवस्था, आईटी और जन सेवाएँ',
    },
    message: {
      te: '"ప్రజల వద్దకే పాలన - మీ సేవ ద్వారా ప్రతి పౌరుడికి పారదర్శకంగా, శ్రమలేకుండా ప్రభుత్వ సంక్షేమం మరియు సేవలందించడమే మా సంకల్పం."',
      en: '"People-first Governance — Delivering every welfare scheme and certificate directly to citizens with zero hassle through transparent digital MeeSeva."',
      hi: '"नागरिक-केंद्रित सुशासन — मीसेवा के माध्यम से हर नागरिक तक पारदर्शी और त्वरित सरकारी सेवाएँ पहुँचाना हमारा संकल्प है।"',
    },
    badge: {
      te: 'ముఖ్యమంత్రి పాలన దార్శనికత',
      en: 'CM Governance Vision',
      hi: 'मुख्यमंत्री शासन विजन',
    },
  },
  {
    id: 'deputy_cm_pawan_kalyan',
    name: {
      te: 'శ్రీ పవన్ కళ్యాణ్',
      en: 'Sri Pawan Kalyan',
      hi: 'श्री पवन कल्याण',
    },
    designation: {
      te: 'గౌరవనీయ ఉప ముఖ్యమంత్రి, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
      en: 'Hon’ble Deputy Chief Minister, Government of Andhra Pradesh',
      hi: 'माननीय उप मुख्यमंत्री, आंध्र प्रदेश सरकार',
    },
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    portfolio: {
      te: 'పంచాయతీరాజ్ & గ్రామీణాభివృద్ధి, గ్రామీణ నీటి సరఫరా, పర్యావరణం & అటవీ శాఖ',
      en: 'Panchayat Raj & Rural Development, Rural Water Supply, Forest & Science',
      hi: 'पंचायती राज एवं ग्रामीण विकास, ग्रामीण जलापूर्ति, वन एवं पर्यावरण',
    },
    message: {
      te: '"గ్రామ పంచాయతీల బలోపేతం, ప్రతి పల్లెకూ స్వచ్ఛమైన తాగునీరు మరియు పర్యావరణ పరిరక్షణతో సుస్థిర ఆంధ్రప్రదేశ్ నిర్మాణమే లక్ష్యం."',
      en: '"Empowering Gram Panchayats, delivering clean tap water to every village, and ensuring sustainable development across rural Andhra Pradesh."',
      hi: '"ग्राम पंचायतों का सशक्तीकरण, हर गाँव तक शुद्ध पेयजल और पर्यावरण संरक्षण हमारा मुख्य ध्येय है।"',
    },
    badge: {
      te: 'గ్రామీణాభివృద్ధి & పంచాయతీరాజ్',
      en: 'Rural Development & Panchayats',
      hi: 'ग्रामीण विकास एवं पंचायती राज',
    },
  },
];

export const DISTRICT_REPRESENTATIVES: DistrictRepresentative[] = [
  // NTR / Vijayawada
  {
    id: 'rep_vja_mp',
    district: 'NTR / Vijayawada',
    type: 'MP',
    name: {
      te: 'శ్రీ కేశినేని శివనాథ్ (చిన్ని)',
      en: 'Sri Kesineni Sivanath (Chinni)',
      hi: 'श्री केशिनेनी शिवनाथ (चिन्नी)',
    },
    constituency: {
      te: 'విజయవాడ లోక్‌సభ నియోజకవర్గం',
      en: 'Vijayawada Lok Sabha (MP)',
      hi: 'विजयवाड़ा लोकसभा (सांसद)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0866-2478901 / 1800-425-4440',
    email: 'mp.vijayawada@gov.in',
    address: {
      te: 'ఎంపీ కార్యాలయం, బందరు రోడ్డు, విజయవాడ, ఎన్టీఆర్ జిల్లా',
      en: 'MP Office, Bandar Road, Vijayawada, NTR District',
      hi: 'सांसद कार्यालय, बंदर रोड, विजयवाड़ा, एनटीआर जिला',
    },
  },
  {
    id: 'rep_vja_central_mla',
    district: 'NTR / Vijayawada',
    type: 'MLA',
    name: {
      te: 'శ్రీ బొండా ఉమామహేశ్వరరావు',
      en: 'Sri Bonda Umamaheswara Rao',
      hi: 'श्री बोंडा उमामहेश्वर राव',
    },
    constituency: {
      te: 'విజయవాడ సెంట్రల్ అసెంబ్లీ నియోజకవర్గం',
      en: 'Vijayawada Central Assembly (MLA)',
      hi: 'विजयवाड़ा सेंट्रल विधानसभा (विधायक)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0866-2589123 / 9440188990',
    address: {
      te: 'ఎమ్మెల్యే ప్రజా సహాయ కేంద్రం, సత్యనారాయణపురం, విజయవాడ',
      en: 'MLA Public Grievance Center, Satyanarayanapuram, Vijayawada',
      hi: 'विधायक जन सेवा केंद्र, सत्यनारायणपुरम, विजयवाड़ा',
    },
  },

  // Visakhapatnam
  {
    id: 'rep_vizag_mp',
    district: 'Visakhapatnam',
    type: 'MP',
    name: {
      te: 'శ్రీ ఎం. శ్రీభరత్',
      en: 'Sri M. Sribharat',
      hi: 'श्री एम. श्रीभारत',
    },
    constituency: {
      te: 'విశాఖపట్నం లోక్‌సభ నియోజకవర్గం',
      en: 'Visakhapatnam Lok Sabha (MP)',
      hi: 'विशाखापट्टनम लोकसभा (सांसद)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0891-2754400 / 1800-425-0002',
    email: 'mp.visakhapatnam@gov.in',
    address: {
      te: 'ఎంపీ కార్యాలయం, సిరిపురం జంక్షన్, విశాఖపట్నం',
      en: 'MP Office, Siripuram Junction, Visakhapatnam',
      hi: 'सांसद कार्यालय, सिरीपुरम, विशाखापट्टनम',
    },
  },
  {
    id: 'rep_vizag_east_mla',
    district: 'Visakhapatnam',
    type: 'MLA',
    name: {
      te: 'శ్రీ వెలగపూడి రామకృష్ణ బాబు',
      en: 'Sri Velagapudi Ramakrishna Babu',
      hi: 'श्री वेलागापुडी रामकृष्ण बाबू',
    },
    constituency: {
      te: 'విశాఖపట్నం ఈస్ట్ అసెంబ్లీ నియోజకవర్గం',
      en: 'Visakhapatnam East Assembly (MLA)',
      hi: 'विशाखापट्टनम पूर्व विधानसभा (विधायक)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0891-2559090',
    address: {
      te: 'ఎమ్మెల్యే క్యాంప్ కార్యాలయం, ఎం.వి.పి కాలనీ, విశాఖపట్నం',
      en: 'MLA Camp Office, MVP Colony, Visakhapatnam',
      hi: 'विधायक कैंप कार्यालय, एमवीपी कॉलोनी, विशाखापट्टनम',
    },
  },

  // Guntur
  {
    id: 'rep_guntur_mp',
    district: 'Guntur',
    type: 'MP',
    name: {
      te: 'డాక్టర్ పెమ్మసాని చంద్రశేఖర్',
      en: 'Dr. Pemmasani Chandra Sekhar',
      hi: 'डॉ. पेम्मासानी चंद्रशेखर',
    },
    constituency: {
      te: 'గుంటూరు లోక్‌సభ నియోజకవర్గం (కేంద్ర మంత్రి)',
      en: 'Guntur Lok Sabha (Union Minister of State)',
      hi: 'गुंटूर लोकसभा (सांसद एवं केंद्रीय राज्य मंत्री)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0863-2234500 / 1800-425-9988',
    email: 'mp.guntur@gov.in',
    address: {
      te: 'కేంద్ర మంత్రి & ఎంపీ కార్యాలయం, బ్రాడీపేట, గుంటూరు',
      en: 'Union Minister & MP Office, Brodipet, Guntur',
      hi: 'केंद्रीय मंत्री एवं सांसद कार्यालय, ब्रोडीपेट, गुंटूर',
    },
  },
  {
    id: 'rep_guntur_west_mla',
    district: 'Guntur',
    type: 'MLA',
    name: {
      te: 'శ్రీ గళ్లా మాధవి',
      en: 'Smt. Galla Madhavi',
      hi: 'श्रीमती गल्ला माधवी',
    },
    constituency: {
      te: 'గుంటూరు పశ్చిమ అసెంబ్లీ నియోజకవర్గం',
      en: 'Guntur West Assembly (MLA)',
      hi: 'गुंटूर पश्चिम विधानसभा (विधायक)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '0863-2348811',
    address: {
      te: 'ఎమ్మెల్యే ప్రజా వేదిక, లక్ష్మీపురం, గుంటూరు',
      en: 'MLA Public Grievance Office, Lakshmipuram, Guntur',
      hi: 'विधायक जन सेवा कार्यालय, लक्ष्मीपुरम, गुंटूर',
    },
  },

  // Tirupati
  {
    id: 'rep_tirupati_mp',
    district: 'Tirupati',
    type: 'MP',
    name: {
      te: 'శ్రీ మద్దెల గురుమూర్తి',
      en: 'Sri Maddila Gurumoorthy',
      hi: 'श्री मद्दिला गुरुमूर्ति',
    },
    constituency: {
      te: 'తిరుపతి లోక్‌సభ నియోజకవర్గం',
      en: 'Tirupati Lok Sabha (MP)',
      hi: 'तिरुपति लोकसभा (सांसद)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    party: 'YSRCP / Parliament',
    phone: '0877-2287600',
    email: 'mp.tirupati@gov.in',
    address: {
      te: 'ఎంపీ క్యాంప్ ఆఫీస్, బైపాస్ రోడ్, తిరుపతి',
      en: 'MP Camp Office, Bypass Road, Tirupati',
      hi: 'सांसद कैंप कार्यालय, बाईपास रोड, तिरुपति',
    },
  },
  {
    id: 'rep_tirupati_mla',
    district: 'Tirupati',
    type: 'MLA',
    name: {
      te: 'శ్రీ ఆరాణి శ్రీనివాసులు',
      en: 'Sri Arani Srinivasulu',
      hi: 'श्री अरणि श्रीनिवासुलु',
    },
    constituency: {
      te: 'తిరుపతి అసెంబ్లీ నియోజకవర్గం',
      en: 'Tirupati Assembly (MLA)',
      hi: 'तिरुपति विधानसभा (विधायक)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
    party: 'JanaSena - NDA',
    phone: '0877-2244100',
    address: {
      te: 'ఎమ్మెల్యే కార్యాలయం, ఆర్.సి. రోడ్డు, తిరుపతి',
      en: 'MLA Office, RC Road, Tirupati',
      hi: 'विधायक कार्यालय, आरसी रोड, तिरुपति',
    },
  },

  // Kurnool
  {
    id: 'rep_kurnool_mp',
    district: 'Kurnool',
    type: 'MP',
    name: {
      te: 'శ్రీ బస్తిపాటి నాగరాజు పంచలింగాల',
      en: 'Sri Bastipati Nagaraju Panchalingala',
      hi: 'श्री बस्तिपति नागराजू पंचलिंगला',
    },
    constituency: {
      te: 'కర్నూలు లోక్‌సభ నియోజకవర్గం',
      en: 'Kurnool Lok Sabha (MP)',
      hi: 'कर्नूल लोकसभा (सांसद)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '08518-245100',
    address: {
      te: 'ఎంపీ కార్యాలయం, కలెక్టరేట్ రోడ్, కర్నూలు',
      en: 'MP Office, Collectorate Road, Kurnool',
      hi: 'सांसद कार्यालय, कलेक्ट्रेट रोड, कर्नूल',
    },
  },
  {
    id: 'rep_kurnool_mla',
    district: 'Kurnool',
    type: 'MLA',
    name: {
      te: 'శ్రీ టి.జి. భరత్',
      en: 'Sri T.G. Bharath',
      hi: 'श्री टी.जी. भरत',
    },
    constituency: {
      te: 'కర్నూలు అసెంబ్లీ నియోజకవర్గం (మంత్రి, పరిశ్రమలు)',
      en: 'Kurnool Assembly (Minister for Industries)',
      hi: 'कर्नूल विधानसभा (उद्योग मंत्री)',
    },
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    party: 'TDP - NDA',
    phone: '08518-228899',
    address: {
      te: 'మంత్రి & ఎమ్మెల్యే కార్యాలయం, బళ్లారి చౌరస్తా, కర్నూలు',
      en: 'Minister & MLA Camp Office, Ballari Chowrasta, Kurnool',
      hi: 'मंत्री एवं विधायक कैंप कार्यालय, बल्लारी चौराहा, कर्नूल',
    },
  },
];
