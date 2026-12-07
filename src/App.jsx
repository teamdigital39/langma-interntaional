import { Routes, Route, Navigate, Link, useLocation, useParams } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
const Thankyou = lazy(() => import("./Pages/HomePages/Thankyou"));
import TopBar from "./Components/Common/Header/TopBar";
const HeroSection = lazy(() => import("./Pages/HomePages/HeroSection"));
const AboutHeroSection = lazy(() => import("./Pages/HomePages/Aboutpage/AboutHeroSection"));
import Footer from "./Pages/HomePages/Footer";
import RelatedLanguagePrograms from "./Components/Common/RelatedLanguagePrograms";
const AbrotHeroSection = lazy(() => import("./Components/Common/WorkAbrot/AbrotHeroSection"));
const StudyAbrotHeroSection = lazy(() => import("./Components/Common/StudyAbortSection/StudyAbrotHeroSection"));
// import InternationalHeroSection1 from "./Components/InternationlHeroSection/InternationalHeroSection1";
const GlobleHeroSection = lazy(() => import("./Components/GlobleHeroSection/GlobleHeroSection"));
import ScrollToTop from "./Pages/HomePages/Loader/ScrollToTop";
import Loader from "./Pages/HomePages/Loader/Loader";
const Investment = lazy(() => import("./Components/InvestmentPage/Investment"));
const Cultural_Programs = lazy(() => import("./Components/Cultural_Infusion_Programs/Cultural_Programs"));
const CulturalHolidays = lazy(() => import("./Components/Cultural Holidays/CulturalHolidays"));
const BusinessPrograms = lazy(() => import("./Components/Business Exchange Programs/BusinessPrograms"));
const Business_Delegation_Programs = lazy(() => import("./Components/Business Delegation Programs/Business_Delegation_Programs"));
const Lagmabusinesshub = lazy(() => import("./Components/LagmabusinessHub/Lagmabusinesshub"));
const Greece = lazy(() => import("./Components/Common/GracePages/Greece"));
const Cyprus = lazy(() => import("./Components/Common/Cyprus/Cyprus"));
const Latvia = lazy(() => import("./Components/Common/Latvia/Latvia"));
const Canada = lazy(() => import("./Components/Common/Canadapage/Canada"));
const UnitedStates = lazy(() => import("./Components/Common/UnitedStates Page/UnitedStates"));
const CostaRica = lazy(() => import("./Components/Common/CostaRica Page/CostaRica"));
const HongKong = lazy(() => import("./Components/Common/HongKong/HongKong"));
const Malaysia = lazy(() => import("./Components/Common/Malaysiapage/Malaysia"));
const Singapore = lazy(() => import("./Components/Common/SingaporePage/Singapore"));
const Thailand = lazy(() => import("./Components/Common/ThailandPage/Thailand"));
// import Australia from "./Components/Common/AustraliaPage/Australia";
const UnitedArabEmirates = lazy(() => import("./Components/Common/UnitedArabEmirates Page/UnitedArabEmirates"));
const Mauritius = lazy(() => import("./Components/Common/Mauritius Page/Mauritius"));
const Arabic = lazy(() => import("./Components/Common/ArabicPages/Arabic"));
const BalkanLanguage = lazy(() => import("./Components/Common/BalkanLanguage page/BalkanLanguage"));
const Chinese = lazy(() => import("./Components/Common/ChinesePage/Chinese"));
const Frame = lazy(() => import("./Components/Common/FramePage/Frame"));
const French = lazy(() => import("./Components/Common/FrenchPage/French"));
const German = lazy(() => import("./Components/Common/GermanPage/German"));
const Hindi = lazy(() => import("./Components/Common/HindiPage/Hindi"));
const ItalianLanguage = lazy(() => import("./Components/Common/ItalianLanguage Page/ItalianLanguage"));
const Japanese = lazy(() => import("./Components/Common/JapanesePage/Japanese"));
const Korean = lazy(() => import("./Components/Common/KoreanPage/Korean"));
const Russian = lazy(() => import("./Components/Common/RussianPage/Russian"));
const Persian = lazy(() => import("./Components/Common/PersianPage/Persian"));
const Polish = lazy(() => import("./Components/Common/PolishPage/Polish"));
const Sanskrit = lazy(() => import("./Components/Common/SanskritPage/Sanskrit"));
const Asia = lazy(() => import("./Components/Common/Asia/Asia"));
import Europe from "./Components/Common/Europe/Europe";
const Australia = lazy(() => import("./Components/Common/Aust/Australia"));
const America = lazy(() => import("./Components/Common/America/America"));
const BlogPage = lazy(() => import("./Pages/HomePages/BlogPage"));
const BlogDetailPage = lazy(() => import("./Pages/HomePages/BlogDetails"));
const ApplyNow = lazy(() => import("./Pages/HomePages/ApplyNow"));
const Poland = lazy(() => import("./Pages/HomePages/Poland"));
import PopupForm from "./Components/PopupForm";
const ContactUs = lazy(() => import("./Pages/HomePages/ContactUs"));
const Career = lazy(() => import("./Pages/HomePages/Career"));
const Privacy = lazy(() => import("./Pages/HomePages/Privacy"));
const Payment = lazy(() => import("./Pages/HomePages/Payment"));
const Event = lazy(() => import("./Pages/HomePages/Event"));
const StudyNetherlandsPage = lazy(() => import("./Pages/HomePages/StudyInNetherlands"));
const StudyInSouthKorea = lazy(() => import("./Pages/HomePages/StudyInSouthKorea"));
const StudyMaltaPage = lazy(() => import("./Pages/HomePages/StudyInMalta"));
const Transcription = lazy(() => import("./Pages/HomePages/Transcription"));
const Translational = lazy(() => import("./Pages/HomePages/Translational"));
const Localization = lazy(() => import("./Pages/HomePages/Localization"));
const Multilanguage = lazy(() => import("./Pages/HomePages/Multilanguage"));
const Profreding = lazy(() => import("./Pages/HomePages/Profreding"));
const Voiceover = lazy(() => import("./Pages/HomePages/Voiceover"));
const Contentwriting = lazy(() => import("./Pages/HomePages/Contentwriting"));
const Dubbing = lazy(() => import("./Pages/HomePages/Dubbing"));
const Subtitle = lazy(() => import("./Pages/HomePages/Subtitle"));
const Workabroad = lazy(() => import("./Pages/HomePages/Workabroad"));
import FloatingCallButton from "./Components/Floatingcalbutton";
const Test = lazy(() => import("./Components/Common/Header/Test"));
const Termscondition = lazy(() => import("./Pages/HomePages/Termscondition"));
const Test1 = lazy(() => import("./Pages/HomePages/Test1"));
const StudyCyprusPage = lazy(() => import("./Pages/HomePages/StudyInCyprus"));
const Certificate = lazy(() => import("./Pages/HomePages/Certificate"));
const StudyDubaiPage = lazy(() => import("./Pages/HomePages/Studynew"));
const StudyPolandPage = lazy(() => import("./Pages/HomePages/StudyPolandPage"));
const StudyGeorgiaPage = lazy(() => import("./Pages/HomePages/StudyInGeorgia"));
const Investment1 = lazy(() => import("./Pages/HomePages/Investment1"));
const PRAssessment = lazy(() => import("./Pages/HomePages/PRAssessment"));
const StudyAbrotHeroSection1 = lazy(() => import("./Pages/HomePages/StudyAbrotHeroSection1"));
const GoldenVisaPage = lazy(() => import("./Pages/HomePages/GoldenVisa"));
const PortugalGoldenVisaPage = lazy(() => import("./Pages/HomePages/PortugalGoldenVis"));
const GreeceGoldenVisaPage = lazy(() => import("./Pages/HomePages/GreeceGoldenVisa"));
const ItalyGoldenVisaPage = lazy(() => import("./Pages/HomePages/ItalyGoldenVisa"));
const HungaryGoldenVisaPage = lazy(() => import("./Pages/HomePages/HungaryGoldenVisa"));
const UaeGoldenVisaPage = lazy(() => import("./Pages/HomePages/UAEGoldenVisa"));
const PanamaGoldenVisaPage = lazy(() => import("./Pages/HomePages/PanamaGoldenVisa"));
const LatviaGoldenVisaPage = lazy(() => import("./Pages/HomePages/LatviaGoldenVisa"));
const LangmaStudyAbroadAssessment = lazy(() => import("./Pages/HomePages/LangmaStudyAbroadAssessment"));
const InternationalHeroSection = lazy(() => import("./Pages/HomePages/InternationalHeroSection"));
const StudyMauritiusPage = lazy(() => import("./Pages/HomePages/StudyInMauritius"));
const StudySingaporePage = lazy(() => import("./Pages/HomePages/StudyInSingapore"));
const LangmaMaltaGlobalResidenceProgrammePage = lazy(() => import("./Pages/HomePages/MaltaGlobalResidenceProgrammePage"));
const LangmaMaltaPermanentResidenceProgrammePage = lazy(() => import("./Pages/HomePages/MaltaResidencyProgram"));
const AndorraPRPage = lazy(() => import("./Pages/HomePages/AndorraPR"));
const AustriaResidencePage = lazy(() => import("./Pages/HomePages/AustriaPR"));
const CyprusPRPage = lazy(() => import("./Pages/HomePages/CyprusPRPage"));
const LangmaEB5USAPage = lazy(() => import("./Pages/HomePages/EB5USA"));
const HungaryBusinessResidencyPage = lazy(() => import("./Pages/HomePages/HungaryBusiness"));
const HungaryWhiteCardPage = lazy(() => import("./Pages/HomePages/HungaryWhiteCard"));
const LangmaIndonesiaSecondHomeVisaPage = lazy(() => import("./Pages/HomePages/IndonesiaSecondHomeVisa"));
const ItalyDNVPage = lazy(() => import("./Pages/HomePages/ItalyDNV"));
const LangmaMaltaNomadPage = lazy(() => import("./Pages/HomePages/MaltaNomad"));
const PortugalGlobalTalentPage = lazy(() => import("./Pages/HomePages/PortugalGlobalTalent"));
const LangmaPortugalStartupVisaPage = lazy(() => import("./Pages/HomePages/PortugalStartup"));
const PortugalD7VisaPage = lazy(() => import("./Pages/HomePages/Portugal_D7"));
const PortugalD8Page = lazy(() => import("./Pages/HomePages/Portugal_D8"));
const SpainDNVPage = lazy(() => import("./Pages/HomePages/SpainDNV"));
const SpainNLVPage = lazy(() => import("./Pages/HomePages/SpainNLVPage"));
const SwitzerlandPRPage = lazy(() => import("./Pages/HomePages/SwitzerlandPR"));
const LangmaThailandEliteVisaPage = lazy(() => import("./Pages/HomePages/ThilandEliteVisa"));
const GoldenVisaAssessment = lazy(() => import("./Pages/HomePages/GoldenVisaAssessment"));
const AboutLangma = lazy(() => import("./Pages/HomePages/Aboutus"));
const LearnGermanLanguage = lazy(() => import("./Pages/HomePages/LearnGermanLanguage"));
const LearnKoreanLanguage = lazy(() => import("./Pages/HomePages/LearnKoreanLanguage"));
const LearnJapaneseLanguage = lazy(() => import("./Pages/HomePages/LearnJapaneseLanguage"));
const LangmaFrenchCourse = lazy(() => import("./Pages/HomePages/LangmaFrenchCourse"));
const LangmaChineseCourse = lazy(() => import("./Pages/HomePages/LangmaChineseCourse"));
const NewLanguageLanding = lazy(() => import("./Pages/HomePages/NewLanguageLanding"));
const ForeignLanguageCoursesInNepal = lazy(() => import("./Pages/HomePages/ForeignLanguageCoursesInNepal"));
const ECLPage = lazy(() => import("./Pages/HomePages/ECLPage"));
const CorporateLanguageTraining = lazy(() => import("./Pages/HomePages/CorporateLanguageTraining"));

const TranslationServices = lazy(() => import("./Pages/HomePages/TranslationServices"));
const HomeLangma = lazy(() => import("./Pages/HomePages/Homepage"));
const SuccessStories = lazy(() => import("./Pages/HomePages/SuccessStories"));
const FAQ = lazy(() => import("./Pages/HomePages/FAQ"));
import {
  GOOGLE_ADS_ID,
  GOOGLE_ANALYTICS_ID,
  GTM_ID,
  STANDALONE_LANDING_ROUTES,
} from "./standaloneLandingRoutes";
import {
  LEGACY_PUBLIC_ROUTES,
  LEGACY_ROUTE_REDIRECTS,
  normalizeLegacyPublicPath,
} from "./legacyRouteRedirects";

function LegacyBlogRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/blog/${encodeURIComponent(slug || "")}`} replace />;
}

function LegacyRouteRedirect({ to }) {
  const location = useLocation();
  const destination = typeof to === "string" ? to.trim() : to;

  return (
    <Navigate
      to={{ pathname: destination, search: location.search, hash: location.hash }}
      replace
    />
  );
}

function LegacyPublicRedirect() {
  const location = useLocation();
  const normalizedPath = normalizeLegacyPublicPath(location.pathname);
  const isSitemap = normalizedPath === "/sitemap.xml";
  let decodedPath = location.pathname;

  try {
    decodedPath = decodeURIComponent(location.pathname);
  } catch {
    // Ignore malformed encodings from old legacy URLs.
  }

  const legacyPublicMatch =
    LEGACY_PUBLIC_ROUTES.includes(normalizedPath) ||
    LEGACY_PUBLIC_ROUTES.includes(decodedPath.replace(/\/+$/, "") || "/");
  const to =
    legacyPublicMatch && LEGACY_ROUTE_REDIRECTS[normalizedPath]
      ? LEGACY_ROUTE_REDIRECTS[normalizedPath]
      : LEGACY_ROUTE_REDIRECTS[normalizedPath] || normalizedPath;

  useEffect(() => {
    if (isSitemap) {
      window.location.replace("/sitemap.xml");
    }
  }, [isSitemap]);

  if (isSitemap) {
    return null;
  }

  return (
    <Navigate
      to={{ pathname: to, search: location.search, hash: location.hash }}
      replace
    />
  );
}

function FAQPage() {
  return (
    <main className="min-h-screen bg-white">
      <Helmet>
        <title>Frequently Asked Questions | Langma International</title>
        <meta
          name="description"
          content="Find answers to common questions about Langma International programmes, enrolment, payments, study formats, and certificates."
        />
      </Helmet>
      <FAQ section="general" />
    </main>
  );
}

const INFORMATION_PAGES = {
  "refund-policy": {
    title: "Refund Policy",
    description:
      "Learn how to confirm the refund and cancellation terms that apply to your Langma International enrolment or service.",
    intro:
      "Refund eligibility can depend on the programme or service, the terms shared at enrolment, and applicable law. Please confirm the written terms for your specific enrolment before making a payment.",
    sections: [
      {
        title: "Before making a payment",
        paragraphs: [
          "Review the fee, cancellation, and refund terms provided for your selected programme or service. If anything is unclear, contact Langma International and ask for the applicable terms in writing before paying.",
        ],
      },
      {
        title: "Requesting a review",
        paragraphs: [
          "For an existing enrolment, contact our team with your name, programme or service, payment reference, and the reason for your request. We will review it against the terms provided for that enrolment and applicable requirements.",
          "This page is general guidance and does not replace the written terms for a particular enrolment or service.",
        ],
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    description:
      "Important information about using Langma International's website and education, career, and global-opportunity guidance.",
    intro:
      "The information on this website is provided for general informational purposes. It is not legal, immigration, financial, or other professional advice.",
    sections: [
      {
        title: "Information can change",
        paragraphs: [
          "Course availability, fees, admission requirements, visa rules, and other programme details may change. Confirm current information with Langma International and the relevant institution or official authority before acting on it.",
        ],
      },
      {
        title: "Individual outcomes",
        paragraphs: [
          "Admission, visa, employment, certification, and other outcomes depend on individual circumstances and decisions made by universities, employers, examination bodies, and government authorities. Langma International does not guarantee a particular outcome.",
        ],
      },
      {
        title: "Get guidance for your situation",
        paragraphs: [
          "Contact our team to discuss your goals and the current options that may apply to you. Where a decision requires professional or official advice, consult the appropriate qualified adviser or authority.",
        ],
      },
    ],
  },
  "our-vision": {
    title: "Our Vision",
    description:
      "Learn about Langma International's vision to connect language learning, education, careers, and cultures.",
    intro:
      "Our vision is to build an integrated ecosystem where language opens doors to education, education shapes global careers, and every journey creates opportunities for cultural connection and growth.",
    sections: [
      {
        title: "Connecting people with opportunity",
        paragraphs: [
          "We bring language learning together with study-abroad guidance, international career support, and global mobility services so people can plan their next step with greater confidence.",
        ],
      },
      {
        title: "Learning across cultures",
        paragraphs: [
          "We believe learning a language is also a way to understand people, participate in new communities, and create meaningful connections across borders.",
        ],
      },
    ],
  },
  "what-we-get": {
    title: "What You Get",
    description:
      "Explore the language learning and international opportunity support available through Langma International.",
    intro:
      "Langma International brings language education and global-opportunity guidance together, helping you explore services that fit your learning or international goals.",
    sections: [
      {
        title: "Language learning support",
        paragraphs: [
          "Explore language programmes, course-level guidance, and learning options to help you identify a suitable next step. Course availability, format, and schedule depend on the current programme and batch.",
        ],
      },
      {
        title: "Guidance for international goals",
        paragraphs: [
          "Depending on your needs, our services can include study-abroad guidance, international career support, translation and language services, and global mobility information.",
          "The right service and any eligibility or outcome depend on your individual circumstances and the requirements of the relevant institution, employer, or authority.",
        ],
      },
    ],
  },
};

function LegacyInfoPage({ page }) {
  const content = INFORMATION_PAGES[page];
  if (!content) {
    throw new Error(`Unknown information page: ${page}`);
  }

  return (
    <main className="min-h-screen bg-[#f7fafc] text-[#203b3d]">
      <Helmet>
        <title>{content.title} | Langma International</title>
        <meta name="description" content={content.description} />
      </Helmet>
      <header className="bg-[#eaf7f6] px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#168b88]">
            Langma International
          </p>
          <h1 className="text-3xl font-bold text-[#296166] sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#4d6263] sm:text-lg">
            {content.intro}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <div className="space-y-8">
          {content.sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-[#dcebea] bg-white p-6 shadow-sm sm:p-8"
            >
              <h2 className="text-xl font-semibold text-[#296166] sm:text-2xl">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 leading-7 text-[#4d6263]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-[#296166] p-6 text-white sm:p-8">
          <h2 className="text-xl font-semibold sm:text-2xl">Have a question?</h2>
          <p className="mt-3 max-w-3xl leading-7 text-white/90">
            Contact Langma International for current programme information or
            guidance about which service may fit your needs.
          </p>
          <Link
            to="/contact/"
            className="mt-5 inline-flex rounded-full bg-white px-5 py-3 font-semibold text-[#296166] transition hover:bg-[#eaf7f6]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}

function StandaloneLandingGtm() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });

    const existingGtmScript = document.querySelector(`script[data-gtm-id="${GTM_ID}"]`);
    if (!existingGtmScript) {
      const gtmScript = document.createElement("script");
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      gtmScript.setAttribute("data-gtm-id", GTM_ID);
      document.head.appendChild(gtmScript);
    }

    window.gtag = window.gtag || function gtag() {
      window.dataLayer.push(arguments);
    };

    const existingAdsScript = document.querySelector(
      `script[data-google-ads-id="${GOOGLE_ADS_ID}"]`
    );
    if (!existingAdsScript) {
      const adsScript = document.createElement("script");
      adsScript.async = true;
      adsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
      adsScript.setAttribute("data-google-ads-id", GOOGLE_ADS_ID);
      document.head.appendChild(adsScript);
    }

    if (!window.__langmaTrackingConfigured) {
      window.gtag("js", new Date());
      window.gtag("config", GOOGLE_ADS_ID);
      window.gtag("config", GOOGLE_ANALYTICS_ID);
      window.__langmaTrackingConfigured = true;
    }
  }, []);

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}

const withRelatedPrograms = (page) => (
  <>
    {page}
    <RelatedLanguagePrograms />
  </>
);

function App({ PrerenderedHome } = {}) {
  const location = useLocation();
  const [loading, setLoading] = useState(() => location.pathname !== "/");
  const normalizedPathname = location.pathname.replace(/\/+$/, "") || "/";
  const isStandaloneLanding = STANDALONE_LANDING_ROUTES.includes(normalizedPathname);

  // Show branded loader only on first paint — not on every Link navigation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <HelmetProvider>
    <div className="w-full overflow-x-hidden">
      {!isStandaloneLanding && <TopBar />}
      <ScrollToTop />
      {!isStandaloneLanding && <FloatingCallButton />}
      {!isStandaloneLanding && loading && <Loader />}
      {isStandaloneLanding && <StandaloneLandingGtm />}

      {PrerenderedHome && normalizedPathname === "/" ? <PrerenderedHome /> : (
      <Suspense fallback={<div className="min-h-[50vh] flex items-center justify-center" role="status">Loading page…</div>}>
        <Routes>
          <Route path="/public" element={<LegacyPublicRedirect />} />
          <Route path="/public/*" element={<LegacyPublicRedirect />} />
          {Object.entries(LEGACY_ROUTE_REDIRECTS).map(([from, to]) => (
            <Route
              key={from}
              path={from}
              element={<LegacyRouteRedirect to={to} />}
            />
          ))}
          {/* <Route path="/" element={<HeroSection />} /> */}
          <Route path="/" element={<HomeLangma />} />
          {/* <Route path="/about" element={<AboutHeroSection />} />*/}
          <Route path="/about" element={<AboutLangma />} />
          <Route path="/our-vision" element={<LegacyInfoPage page="our-vision" />} />
          <Route path="/what-we-get" element={<LegacyInfoPage page="what-we-get" />} />
          <Route path="/refund-policy" element={<LegacyInfoPage page="refund-policy" />} />
          <Route path="/disclaimer" element={<LegacyInfoPage page="disclaimer" />} />
          <Route path="/work-abroad" element={<AbrotHeroSection />} />
          {/* <Route path="/study-abroad" element={<StudyAbrotHeroSection />} /> */}
          <Route path="/study-abroad" element={<StudyAbrotHeroSection1 />} />
          {/* <Route path="/languages" element={<InternationalHeroSection />} /> */}
          <Route path="/global-assist" element={<GlobleHeroSection />} />
          <Route path="/golden-visa" element={<GoldenVisaPage />} />
          <Route path="/portugal-golden-visa" element={<PortugalGoldenVisaPage />} />
          <Route path="/greece-golden-visa" element={<GreeceGoldenVisaPage />} />
          <Route path="/italy-golden-visa" element={<ItalyGoldenVisaPage />} />
          <Route path="/hungary-golden-visa" element={<HungaryGoldenVisaPage />} />
          <Route path="/uae-golden-visa" element={<UaeGoldenVisaPage />} />
          <Route path="/panama-golden-visa" element={<PanamaGoldenVisaPage />} />
          <Route path="/latvia-golden-visa" element={<LatviaGoldenVisaPage />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/programs" element={<Cultural_Programs />} />
          <Route path="/holidays" element={<CulturalHolidays />} />
          <Route path="/business_Programs" element={<BusinessPrograms />} />
          <Route path="/business_delegation_programs" element={<Business_Delegation_Programs />} />
          <Route path="/lagmabusinesshub" element={<Lagmabusinesshub />} />
          <Route path="/greece" element={<Greece />} />
          <Route path="/cyprus" element={<Cyprus />} />
          <Route path="/latvia" element={<Latvia />} />
          <Route path="/canada" element={<Canada />} />
          <Route path="/unitedstate" element={<UnitedStates />} />
          <Route path="/costaRica" element={<CostaRica />} />
          <Route path="/hongkong" element={<HongKong />} />
          <Route path="/malasiya" element={<Malaysia/>} />
          <Route path="/singapore" element={<Singapore/>} />
          <Route path="/thailand" element={<Thailand/>} />
          <Route path="/australia" element={<Australia/>} />
          <Route path="/unitedarab" element={<UnitedArabEmirates/>} />
          <Route path="/mauritius" element={<Mauritius/>} />
          <Route path="/balkan-language" element={withRelatedPrograms(<BalkanLanguage />)} />
          <Route path="/chinese" element={withRelatedPrograms(<Chinese />)} />
          <Route path="/frame" element={withRelatedPrograms(<Frame />)} />
          <Route path="/french" element={withRelatedPrograms(<French />)} />
          <Route path="/german" element={withRelatedPrograms(<German />)} />
          <Route path="/hind" element={withRelatedPrograms(<Hindi />)} />
          <Route path="/online-italian-la" element={withRelatedPrograms(<ItalianLanguage />)} />
          <Route path="/online-japanese-la" element={withRelatedPrograms(<Japanese />)} />
          <Route path="/online-ko" element={withRelatedPrograms(<Korean />)} />
          <Route path="/russian" element={withRelatedPrograms(<Russian />)} />
          <Route path="/persian" element={withRelatedPrograms(<Persian />)} />
          <Route path="/polish" element={withRelatedPrograms(<Polish />)} />
          <Route path="/sanskrit" element={withRelatedPrograms(<Sanskrit />)} />
          <Route path="/asia" element={<Asia/>} />
          <Route path="/europe" element ={<Europe/>} />
          <Route path="/aust" element={<Australia/>} />
          <Route path="/america" element={<America/>} />
          <Route path="/blog" element={<BlogPage/>} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/corporate-language-training" element={<CorporateLanguageTraining />} />
          <Route path="/success-stories" element={<SuccessStories />} />
          <Route path="/gallery" element={<Navigate to="/success-stories" replace />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/blog-detail/:slug" element={<LegacyBlogRedirect />} />
          {/* <Route path="/poland" element={<Poland/>} /> */}
          <Route path="/contact" element={<ContactUs/>} />
          <Route path="/apply-now" element={<ApplyNow />} />
          <Route path="/career" element={<Career/>} />
          <Route path="/privacy-policy" element={<Privacy/>} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/events" element={<Event />} />
          <Route path="/transcription" element={<Transcription />} />
          <Route path="/translational" element={<Translational />} />
          <Route path="/localization" element={<Localization />} />
          <Route path="/multilanguage" element={<Multilanguage />} />
          <Route path="/proofreading" element={<Profreding />} />
          <Route path="/profreding" element={<Profreding />} />
          <Route path="/voiceover" element={<Voiceover />} />
          <Route path="/content-writing" element={<Contentwriting />} />
          <Route path="/dubbing" element={<Dubbing />} />
          <Route path="/subtitle" element={<Subtitle />} />
          <Route path="/work-abroad1" element={<Workabroad />} />
          <Route
  path="/course-details/:languageSlug/:courseSlug"
  element={<Test />}
/>
          <Route path="/certificate" element={<Certificate />} />
          <Route path="/terms-and-conditions" element={<Termscondition />} />
          <Route path="/tt" element={<Test1 />} />
          <Route path="/dubai" element={<StudyDubaiPage />} />
          <Route path="/poland" element={<StudyPolandPage />} />
          <Route path="/pr-by-investment" element={<Investment1/>} />
          <Route path="/assessment" element={<PRAssessment />} />
          <Route path="/study-assessment" element={<LangmaStudyAbroadAssessment />} />
          {/* <Route path="/jkl" element={<StudyAbrotHeroSection1 />} /> */}
          <Route path="/languages" element={<InternationalHeroSection />} />
          <Route path="/netherlands" element={<StudyNetherlandsPage />} />
          <Route path="/south-korea" element={<StudyInSouthKorea />} />
          <Route path="/malta" element={<StudyMaltaPage />} />
          <Route path="/study-in-mauritius" element={<StudyMauritiusPage />} />
          <Route path="/study-in-singapore" element={<StudySingaporePage/>} />
          {/* <Route path="/dubai" element={<StudyDubaiPage />} /> */}
          <Route path="/georgia" element={<StudyGeorgiaPage />} />
          <Route path="/study-in-cyprus" element={<StudyCyprusPage />} />
          <Route path="/malta-global" element={<LangmaMaltaGlobalResidenceProgrammePage />} />
          <Route path="/malta-residency" element={<LangmaMaltaPermanentResidenceProgrammePage />} />
          <Route path="/malta-nomad" element={<LangmaMaltaNomadPage />} />
          <Route path="/cyprus-pr" element={<CyprusPRPage />} />
          <Route path="/andorra-residency" element={<AndorraPRPage />} />
          <Route path="/portugal-d7" element={<PortugalD7VisaPage />} />
          <Route path="/portugal-d8" element={<PortugalD8Page />} />
          <Route path="/portugal-startup-visa" element={<LangmaPortugalStartupVisaPage />} />
          <Route path="/portugal-global-talent" element={<PortugalGlobalTalentPage />} />
          <Route path="/spain-nlv" element={<SpainNLVPage />} />
          <Route path="/spain-digital-nomad" element={<SpainDNVPage />} />
          <Route path="/italy-digital-nomad" element={<ItalyDNVPage />} />
          <Route path="/austria-residency" element={<AustriaResidencePage />} />
          <Route path="/switzerland-residency" element={<SwitzerlandPRPage />} />
          <Route path="/hungary-white-card" element={<HungaryWhiteCardPage />} />
          <Route path="/hungary-business-residency" element={<HungaryBusinessResidencyPage />} />
          <Route path="/eb5-usa" element={<LangmaEB5USAPage />} />
          <Route path="/indonesia-second-home-visa" element={<LangmaIndonesiaSecondHomeVisaPage />} />
          <Route path="/thailand-elite-visa" element={<LangmaThailandEliteVisaPage />} />
          <Route path="/learn-german-language" element={withRelatedPrograms(<LearnGermanLanguage />)} />
          <Route path="/learn-korean-language" element={withRelatedPrograms(<LearnKoreanLanguage />)} />
          <Route path="/learn-japanese-language" element={withRelatedPrograms(<LearnJapaneseLanguage />)} />
          <Route path="/learn-french-language" element={withRelatedPrograms(<LangmaFrenchCourse />)} />
          <Route path="/learn-chinese-language" element={withRelatedPrograms(<LangmaChineseCourse />)} />
          <Route path="/german-language-course" element={withRelatedPrograms(<NewLanguageLanding language="German" />)} />
          <Route path="/korean-language-course" element={withRelatedPrograms(<NewLanguageLanding language="Korean" />)} />
          <Route path="/japanese-language-course" element={withRelatedPrograms(<NewLanguageLanding language="Japanese" />)} />
          <Route path="/french-language-course" element={withRelatedPrograms(<NewLanguageLanding language="French" />)} />
          <Route path="/chinese-language-course" element={withRelatedPrograms(<NewLanguageLanding language="Chinese" />)} />

          <Route path="/translation-services" element={<TranslationServices />} />
          <Route path="/ecl" element={<ECLPage />} />
          <Route
            path="/foreign-language-courses-in-nepal"
            element={<ForeignLanguageCoursesInNepal />}
          />
          <Route path="/:slug" element={withRelatedPrograms(<Arabic />)} />
          <Route path="/golden-visa-assessment" element={<GoldenVisaAssessment/>} />
        <Route path="/thank-you" element={<Thankyou />} />
          {/* <Route path="/newhome" element={<HomeLangma/>} /> */}
          </Routes>
        </Suspense>
      )}
      {!isStandaloneLanding && <Footer />}
      </div>
    </HelmetProvider>
  );
}

export default App;
