import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Plus, Send } from 'lucide-react';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useCursor } from '../context/CursorContext';
import { Reveal } from '../components/ui/Motion';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea, Checkbox } from '../components/ui/Form';

/* ------------------------------------------------------------------ */
/* Copy (supplied by client review)                                    */
/* ------------------------------------------------------------------ */

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand & Evaluate',
    body: "We assess your society's aspirations, existing needs and redevelopment potential.",
  },
  {
    number: '02',
    title: 'Plan & Envision',
    body: "We develop thoughtful plans balancing design, feasibility and residents' needs.",
  },
  {
    number: '03',
    title: 'Align & Commit',
    body: 'We ensure transparent discussions, clear commitments and a shared vision.',
  },
  {
    number: '04',
    title: 'Build With Precision',
    body: 'We uphold quality, attention to detail and execution discipline at every stage.',
  },
  {
    number: '05',
    title: 'Deliver & Begin Anew',
    body: 'We create modern homes that enhance comfort, lifestyle and community pride.',
  },
];

const VOICES = [
  {
    quote:
      'A redevelopment partner is defined not merely by what they promise, but by how they conduct themselves through every stage of the journey.',
    role: 'Society Chairman / Managing Committee Member',
    source: 'Society name · Redevelopment project location',
  },
  {
    quote:
      'The experience, clarity of communication and commitment to execution make a significant difference in navigating the complexities of redevelopment.',
    role: 'Project Management Consultant / Architect',
    source: 'Consultant name · Project / Society',
  },
];

const FAQS = [
  {
    q: 'Which housing societies can opt for redevelopment?',
    a: "Housing societies can consider redevelopment based on factors such as the building's age and structural condition, land ownership, development potential and applicable planning regulations. A technical and legal feasibility assessment helps determine whether redevelopment is viable and the benefits it can offer members.",
  },
  {
    q: 'How can a housing society initiate the redevelopment process?',
    a: "The process begins with discussions among society members and a formal proposal for redevelopment. The society must follow the prescribed procedure under Maharashtra's cooperative housing society framework, including convening a Special General Body Meeting (SGM), appointing a PMC or architect, assessing feasibility and obtaining the necessary member approvals.",
  },
  {
    q: "What percentage of members' consent is required for redevelopment?",
    a: "Under Maharashtra's revised Government Order dated 30 September 2026, a redevelopment decision requires approval from at least 51% of the society's total membership. The prescribed SGM quorum is two-thirds of the total membership. Specific attendance, voting and documentation requirements must also be followed.",
  },
  {
    q: 'Can a society undertake redevelopment if it does not have a conveyance deed?',
    a: 'Yes, a society may explore redevelopment even if it does not have a registered conveyance deed. However, the ownership status and title of the land must be legally examined. The society may need to obtain conveyance or Deemed Conveyance, wherever applicable, to establish its legal rights over the property. A title search and legal due diligence are recommended before initiating redevelopment.',
  },
  {
    q: 'What is the role of a Project Management Consultant (PMC) in redevelopment?',
    a: "A PMC represents the society's technical interests throughout the redevelopment journey. Its responsibilities include assessing project feasibility, preparing redevelopment proposals, facilitating the tendering process, evaluating developer offers and monitoring construction progress and quality.",
  },
  {
    q: 'What documents are required to initiate redevelopment?',
    a: "Some important documents include the society registration certificate, conveyance deed or land ownership records, property card, existing sanctioned building plans, Occupation Certificate (OC), structural audit report, member details and individual flat agreements. Additional documents may be required depending on the property's ownership and regulatory status.",
  },
  {
    q: 'What benefits can members expect through redevelopment?',
    a: "Depending on the property's development potential and mutually agreed terms, members may receive additional carpet area, corpus compensation, rental assistance during construction, shifting expenses and upgraded facilities. All benefits and commitments should be clearly documented in the redevelopment agreement.",
  },
  {
    q: 'When do members need to vacate their existing homes?',
    a: 'Members should vacate only after the prescribed legal approvals and contractual requirements have been fulfilled. These include execution of the Development Agreement and individual Permanent Alternate Accommodation Agreements, along with the necessary approvals and agreed transit accommodation or rental arrangements.',
  },
  {
    q: 'What agreements protect society members during redevelopment?',
    a: 'The Development Agreement (DA) between the society and developer and the Permanent Alternate Accommodation Agreement (PAAA) with individual members are essential documents. They should clearly establish carpet area, compensation, rental arrangements, construction timelines, specifications, obligations and remedies in case of default. Independent legal review is advisable before signing.',
  },
  {
    q: 'How does MahaRERA protect society members in redevelopment?',
    a: 'Redevelopment projects falling within the registration requirements of the Real Estate (Regulation and Development) Act, 2016, must comply with applicable MahaRERA provisions. These include project registration, prescribed disclosures, construction progress updates and other regulatory obligations, helping ensure transparency and accountability.',
  },
];

const ROLE_OPTIONS = [
  'Chairman',
  'Secretary',
  'Committee Member',
  'Society Member',
  'PMC',
  'Other',
];

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  society: '',
  location: '',
  plotSize: '',
  buildings: '',
  members: '',
  role: '',
  details: '',
  agreed: false,
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export const RedevelopmentPage: React.FC = () => {
  const { lenis } = useSmoothScroll();
  const { setCursorVariant, resetCursor } = useCursor();
  const formRef = useRef<HTMLElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    if (lenis) lenis.scrollTo(0, { immediate: true });
  }, [lenis]);

  const scrollToForm = () => {
    const el = formRef.current;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90 });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  const set = (key: keyof typeof EMPTY_FORM) => (value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Contact number is required';
    else if (form.phone.replace(/\D/g, '').length < 8) errs.phone = 'Please provide a valid contact number';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Please provide a valid email';
    if (!form.society.trim()) errs.society = 'Society / building name is required';
    if (!form.location.trim()) errs.location = 'Location / area is required';
    if (!form.agreed) errs.agreed = 'Please accept to proceed';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const eyebrow =
    'font-sans text-[13px] sm:text-[14px] tracking-[0.25em] uppercase text-[#9E6D38] font-semibold block';
  const h2 =
    'font-editorial text-[36px] md:text-[44px] lg:text-[56px] font-light leading-[1.1] tracking-tight text-[#1C443B]';
  const body =
    'font-sans text-[17px] sm:text-[18px] text-[#1C443B] font-light leading-[1.75]';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
    >
      {/* 1. HERO */}
      <section
        className="relative w-full pt-36 sm:pt-44 lg:pt-52 pb-20 sm:pb-24 px-6 sm:px-10 lg:px-16"
        aria-label="Redevelopment"
      >
        <div className="w-full max-w-[1400px] mx-auto space-y-8">
          <Reveal>
            <span className={eyebrow}>REDEVELOPMENT</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-editorial text-[52px] md:text-[72px] lg:text-[88px] font-light leading-[1.02] tracking-tight text-[#1C443B] max-w-[1000px]">
              Renewing Homes.{' '}
              <span className="italic font-normal text-[#9E6D38]">Reimagining Futures.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="font-sans text-[20px] md:text-[22px] lg:text-[24px] text-[#1C443B]/85 font-normal leading-[1.55] max-w-[760px]">
              Every home holds a history. Every community, a story. Redevelopment is more than the
              transformation of an existing structure. It is the responsibility of renewing homes,
              preserving community bonds, honouring the trust of residents and creating a better
              future for generations to come.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <Button variant="primary" size="lg" showArrow onClick={scrollToForm}>
              Partner With Vaswani Group
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 2. OUR APPROACH */}
      <section
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 border-t border-[#1C443B]/10"
        aria-label="Our approach"
      >
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5 space-y-4">
            <span className={eyebrow}>OUR APPROACH</span>
            <h2 className={h2}>
              Listening first.{' '}
              <span className="italic font-normal text-[#1C443B]">Building next.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={`lg:col-span-7 space-y-6 max-w-[680px] ${body}`}>
            <p>
              Redevelopment is a journey that involves aspirations, emotions and important
              decisions. We understand that behind every building is a community that has built
              years of memories, relationships and a sense of belonging.
            </p>
            <p>
              Our approach begins with listening, understanding the needs of every stakeholder and
              building a redevelopment vision that brings together the aspirations of today with
              the promise of tomorrow. Through thoughtful planning, transparent communication and
              disciplined execution, we endeavour to make every transition reassuring and every new
              beginning worthwhile.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 3. OUR PROCESS */}
      <section
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#1C443B] text-white"
        aria-label="Our process"
      >
        <div className="w-full max-w-[1400px] mx-auto space-y-14">
          <Reveal className="space-y-4">
            <span className="font-sans text-[13px] sm:text-[14px] tracking-[0.25em] uppercase text-[#d7c2a3] font-semibold block">
              OUR PROCESS
            </span>
            <h2 className="font-editorial text-[36px] md:text-[44px] lg:text-[56px] font-light leading-[1.1] tracking-tight">
              Five steps, one shared vision.
            </h2>
          </Reveal>

          <ol className="relative grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* connector line (desktop) */}
            <div
              aria-hidden
              className="hidden lg:block absolute top-[27px] left-[27px] right-[27px] h-px bg-gradient-to-r from-[#d7c2a3]/60 via-[#d7c2a3]/30 to-[#d7c2a3]/60"
            />
            {/* connector line (mobile) */}
            <div
              aria-hidden
              className="lg:hidden absolute top-[27px] bottom-[27px] left-[27px] w-px bg-[#d7c2a3]/30"
            />
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.1}>
                <li className="relative flex lg:block gap-5 lg:gap-0 lg:space-y-5">
                  <span className="relative z-10 shrink-0 w-[54px] h-[54px] rounded-full bg-[#1C443B] border border-[#d7c2a3]/70 flex items-center justify-center font-editorial text-[22px] text-[#d7c2a3]">
                    {step.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-editorial text-[26px] lg:text-[28px] font-light leading-[1.15]">
                      {step.title}
                    </h3>
                    <p className="font-sans text-[15px] sm:text-[16px] text-white/75 font-light leading-[1.65]">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. WHY VASWANI GROUP */}
      <section
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16"
        aria-label="Why Vaswani Group"
      >
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5 space-y-4">
            <span className={eyebrow}>WHY VASWANI GROUP?</span>
            <h2 className={h2}>
              A Legacy of Trust.{' '}
              <span className="italic font-normal text-[#1C443B]">
                A Commitment to What Comes Next.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={`lg:col-span-7 space-y-6 max-w-[680px] ${body}`}>
            <p>
              Redevelopment calls for more than the ability to build. It calls for experience,
              sensitivity, financial understanding and the commitment to stand by every promise
              made.
            </p>
            <p>
              With over four decades of experience in real estate, Vaswani Group brings a
              considered approach to redevelopment, one that respects the people, the property and
              the responsibility entrusted to us.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. VOICES OF TRUST */}
      <section
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 border-t border-[#1C443B]/10"
        aria-label="Voices of trust"
      >
        <div className="w-full max-w-[1400px] mx-auto space-y-12">
          <Reveal className="space-y-4">
            <span className={eyebrow}>VOICES OF TRUST</span>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {VOICES.map((v, i) => (
              <Reveal key={v.role} delay={i * 0.12}>
                <figure className="h-full rounded-2xl bg-white/70 border border-[#1C443B]/10 p-8 sm:p-10 space-y-6">
                  <blockquote className="font-editorial text-[24px] sm:text-[28px] font-light leading-[1.35] text-[#1C443B]">
                    &ldquo;{v.quote}&rdquo;
                  </blockquote>
                  <figcaption className="font-sans text-[15px] text-[#1C443B]/80 leading-relaxed">
                    <span className="block font-semibold text-[#1C443B]">{v.role}</span>
                    <span className="block">({v.source})</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PARTNER WITH US FORM */}
      <section
        ref={formRef}
        id="partner-form"
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#FAF8F5]/80 border-t border-[#1C443B]/10"
        aria-label="Partner with Vaswani Group"
      >
        <div className="w-full max-w-[920px] mx-auto space-y-10">
          <Reveal className="space-y-4">
            <span className={eyebrow}>PARTNER WITH VASWANI GROUP</span>
            <h2 className={h2}>Tell us about your society.</h2>
            <p className={`${body} max-w-[620px]`}>
              Share a few details about your society. Our redevelopment team will connect with you
              to understand your requirements and discuss the way forward.
            </p>
          </Reveal>

          {isSubmitted ? (
            <div className="rounded-2xl bg-white border border-[#1C443B]/10 p-10 sm:p-14 text-center space-y-5">
              <div className="mx-auto w-16 h-16 rounded-full bg-[#1C443B]/10 border border-[#1C443B] flex items-center justify-center text-[#1C443B]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-editorial text-[36px] font-light text-[#1C443B] leading-[1.1]">
                Thank you, {form.name}
              </h3>
              <p className="font-sans text-[17px] text-[#1C443B] font-light leading-relaxed max-w-[480px] mx-auto">
                A Vaswani Group representative will reach out to you at the earliest.
              </p>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setForm(EMPTY_FORM);
                  setErrors({});
                  setIsSubmitted(false);
                }}
              >
                Submit Another Enquiry
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white border border-[#1C443B]/10 p-6 sm:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Input
                  label="Name"
                  required
                  value={form.name}
                  onChange={(e) => set('name')(e.target.value)}
                  error={errors.name}
                />
                <Input
                  label="Contact Number"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => set('phone')(e.target.value)}
                  error={errors.phone}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email')(e.target.value)}
                  error={errors.email}
                />
                <Input
                  label="Society / Building Name"
                  required
                  value={form.society}
                  onChange={(e) => set('society')(e.target.value)}
                  error={errors.society}
                />
                <Input
                  label="Location / Area"
                  required
                  value={form.location}
                  onChange={(e) => set('location')(e.target.value)}
                  error={errors.location}
                />
                <Input
                  label="Plot Size"
                  value={form.plotSize}
                  onChange={(e) => set('plotSize')(e.target.value)}
                />
                <Input
                  label="Number of Buildings"
                  inputMode="numeric"
                  value={form.buildings}
                  onChange={(e) => set('buildings')(e.target.value)}
                />
                <Input
                  label="Approximate Number of Members / Flats"
                  inputMode="numeric"
                  value={form.members}
                  onChange={(e) => set('members')(e.target.value)}
                />
              </div>

              <Select
                label="Your Role"
                placeholder="Select your role"
                value={form.role}
                onChange={(v) => set('role')(v)}
                options={ROLE_OPTIONS.map((r) => ({ value: r, label: r }))}
              />

              <Textarea
                label="Details of Redevelopment"
                rows={4}
                value={form.details}
                onChange={(e) => set('details')(e.target.value)}
              />

              <div>
                <Checkbox
                  checked={form.agreed}
                  onChange={(checked) => set('agreed')(checked)}
                  label={
                    <span>
                      I agree to be contacted by Vaswani Group about my enquiry and acknowledge the{' '}
                      <span className="text-[#1C443B] underline font-semibold">Privacy Policy</span>.
                    </span>
                  }
                />
                {errors.agreed && (
                  <p className="font-sans text-[16px] text-red-500 mt-1">{errors.agreed}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                className="w-full"
                icon={<Send className="w-5 h-5" />}
              >
                Submit Enquiry
              </Button>
            </form>
          )}
        </div>
      </section>

      {/* 7. FAQs */}
      <section
        className="w-full py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16"
        aria-label="Frequently asked questions"
      >
        <div className="w-full max-w-[1000px] mx-auto space-y-10">
          <Reveal className="space-y-4">
            <span className={eyebrow}>FAQs</span>
            <h2 className={h2}>Questions societies often ask.</h2>
          </Reveal>

          <div className="divide-y divide-[#1C443B]/15 border-y border-[#1C443B]/15">
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    onMouseEnter={() => setCursorVariant('pointer')}
                    onMouseLeave={resetCursor}
                    className="w-full flex items-start justify-between gap-6 py-6 text-left cursor-pointer group"
                  >
                    <span className="flex gap-4 sm:gap-6">
                      <span className="font-editorial text-[22px] text-[#9E6D38] pt-0.5">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-editorial text-[22px] sm:text-[26px] font-light leading-[1.25] text-[#1C443B]">
                        {faq.q}
                      </span>
                    </span>
                    <Plus
                      className={`w-6 h-6 shrink-0 text-[#1C443B] transition-transform duration-500 ${
                        open ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className={`pb-7 pl-10 sm:pl-[60px] pr-4 max-w-[800px] ${body}`}>
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={scrollToForm}
              onMouseEnter={() => setCursorVariant('pointer')}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 font-sans text-[16px] font-semibold text-[#1C443B] hover:text-[#9E6D38] transition-colors cursor-pointer"
            >
              Partner with Vaswani Group <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
