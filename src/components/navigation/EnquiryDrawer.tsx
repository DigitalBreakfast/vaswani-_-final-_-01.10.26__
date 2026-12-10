import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Phone, Send } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';
import { useCursor } from '../../context/CursorContext';
import { useSmoothScroll } from '../../context/SmoothScrollContext';
import { Input, Select, Textarea, Checkbox } from '../ui/Form';
import { Button } from '../ui/Button';
import { CONTACT } from '../../config/contact';

export const EnquiryDrawer: React.FC = () => {
  const { isEnquiryDrawerOpen, closeEnquiryDrawer } = useNavigation();
  const { setCursorVariant, resetCursor } = useCursor();
  const { stop: stopLenis, start: startLenis } = useSmoothScroll();
  const drawerScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeEnquiryDrawer();
      }
    };

    if (isEnquiryDrawerOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      stopLenis();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      startLenis();
    };
  }, [isEnquiryDrawerOpen, closeEnquiryDrawer, stopLenis, startLenis]);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    preferredTimeline: '',
    investmentRange: '',
    message: '',
    agreedToPrivacy: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    else if (formData.phone.replace(/\D/g, '').length < 8) errs.phone = 'Please provide a valid phone number';
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Please provide a valid email';
    if (!formData.agreedToPrivacy) errs.agreedToPrivacy = 'Please accept privacy terms to proceed';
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

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyType: '',
      preferredTimeline: '',
      investmentRange: '',
      message: '',
      agreedToPrivacy: false,
    });
    setErrors({});
  };

  return (
    <AnimatePresence>
      {isEnquiryDrawerOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden flex justify-end"
          onWheel={(e) => {
            if (drawerScrollRef.current) {
              drawerScrollRef.current.scrollTop += e.deltaY;
            }
          }}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiryDrawer}
            className="fixed inset-0 bg-[#1A1C1E]/50 backdrop-blur-sm transition-opacity cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerScrollRef}
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            onWheel={(e) => {
              e.stopPropagation();
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#FAF8F5] border-l border-[#EAE4D6] shadow-2xl h-full flex flex-col justify-between overflow-y-auto overscroll-contain z-10"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 border-b border-[#EAE4D6] flex items-center justify-between sticky top-0 bg-[#FAF8F5]/95 backdrop-blur-xl z-20">
              <div>
                <span className="font-sans text-[16px] md:text-[17px] lg:text-[18px] uppercase tracking-wider text-[#1C443B] font-semibold block">
                  Project Enquiry
                </span>
                <h3 className="font-editorial text-[36px] md:text-[44px] lg:text-[56px] font-light text-[#1A1C1E] mt-1 leading-[1.1]">
                  Enquire with Vaswani
                </h3>
              </div>

              <button
                onClick={closeEnquiryDrawer}
                onMouseEnter={() => setCursorVariant('pointer')}
                onMouseLeave={resetCursor}
                className="w-10 h-10 rounded-full bg-[#1A1C1E]/[0.04] hover:bg-[#1A1C1E]/[0.08] border border-[#EAE4D6] flex items-center justify-center text-[#6C7382] hover:text-[#1A1C1E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-8 flex-1">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                  <div className="w-16 h-16 rounded-full bg-[#1C443B]/10 border border-[#1C443B] flex items-center justify-center text-[#1C443B] animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <span className="font-sans text-[16px] md:text-[17px] lg:text-[18px] uppercase tracking-wider text-[#1C443B] font-semibold block">
                      Enquiry Received
                    </span>
                    <h4 className="font-editorial text-[36px] md:text-[44px] lg:text-[56px] font-light text-[#1A1C1E] leading-[1.1]">
                      Thank You, {formData.name}
                    </h4>
                    <p className="font-sans text-[16px] md:text-[17px] lg:text-[18px] text-[#6C7382] leading-relaxed">
                      Thank you for your interest. A Vaswani Group representative will reach out to you at the earliest.
                    </p>
                  </div>
                  <Button variant="secondary" size="md" onClick={handleReset}>
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <p className="font-sans text-[16px] md:text-[17px] lg:text-[18px] text-[#6C7382] leading-relaxed">
                    Please share a few details and our sales team will get in touch.
                  </p>

                  <div className="space-y-4">
                    <Input
                      label="Full Name"
                      placeholder="e.g. Eleanor Vance"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      error={errors.name}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Email Address (optional)"
                        type="email"
                        placeholder="eleanor@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        error={errors.email}
                      />

                      <Input
                        label="Phone Number"
                        type="tel"
                        placeholder="+91 98000 00000"
                        required
                        error={errors.phone}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <Select
                      label="Property or Location of Interest"
                      placeholder="Select project name, location"
                      value={formData.propertyType}
                      onChange={(val) => setFormData({ ...formData, propertyType: val })}
                      options={[
                        { value: 'seascape', label: 'Seascape, Juhu' },
                        { value: 'verano-montclaire', label: 'Verano / Montclaire, Bandra West' },
                        { value: 'viona', label: 'Viona, Andheri West' },
                        { value: 'vista-one', label: 'Vista One, Kandivali West' },
                        { value: 'avania', label: 'Avania, Bandra West' },
                        { value: 'bel-air', label: 'Bel Air, Bandra West' },
                        { value: 'other', label: 'Other / Not sure yet' },
                      ]}
                    />

                    <Select
                      label="Anticipated Timeline"
                      placeholder="Select a timeline"
                      value={formData.preferredTimeline}
                      onChange={(val) => setFormData({ ...formData, preferredTimeline: val })}
                      options={[
                        { value: 'nearing-possession', label: 'Nearing possession' },
                        { value: 'under-construction', label: 'Under construction' },
                        { value: 'newly-launched', label: 'Newly launched' },
                      ]}
                    />

                    <Textarea
                      label="Message"
                      placeholder="Please share details of your enquiry"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />

                    <div className="pt-2">
                      <Checkbox
                        checked={formData.agreedToPrivacy}
                        onChange={(checked) => setFormData({ ...formData, agreedToPrivacy: checked })}
                        label={
                          <span>
                            I agree to be contacted by Vaswani Group about my enquiry and acknowledge the{' '}
                            <span className="text-[#1C443B] underline font-semibold">Privacy Policy</span>.
                          </span>
                        }
                      />
                      {errors.agreedToPrivacy && (
                        <p className="font-sans text-[16px] text-red-500 mt-1">{errors.agreedToPrivacy}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={isSubmitting}
                      className="w-full"
                      icon={<Send className="w-5 h-5" />}
                    >
                      Request a Preview
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Line Footer - Level 04 */}
            <div className="p-6 bg-[#FAF8F5] border-t border-[#EAE4D6] flex items-center justify-between font-sans text-[16px] md:text-[17px] lg:text-[18px] text-[#6C7382]">
              <span className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1C443B]" /> Call us
              </span>
              <a href={`tel:${CONTACT.phoneTel}`} className="text-[#1A1C1E] hover:text-[#1C443B] font-semibold">
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
