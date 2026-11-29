import { useState, ChangeEvent, FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import { SectionTitle } from './EditorialMotion';
import { useTheme } from '../context/theme-context';

interface SubmissionState {
  type: 'success' | 'error';
  message: string;
}

const Contact = () => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionState | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus(null);

    const formElement = e.currentTarget;
    const rawFormData = new FormData(formElement);
    const encodedParams = new URLSearchParams();

    rawFormData.forEach((value, key) => {
      encodedParams.append(key, typeof value === 'string' ? value : value.name);
    });

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodedParams.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission returned ${response.status}`);
      }

      setSubmissionStatus({
        type: 'success',
        message: 'Thank you for reaching out. Our Karachi studio will respond within 24 hours.',
      });
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    } catch (error) {
      setSubmissionStatus({
        type: 'error',
        message: `Unable to submit inquiry (${(error as Error).message}). Please call +92 321 4853051 directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const underlineFieldClasses =
    'w-full bg-transparent border-0 border-b border-[var(--border-subtle)] focus:border-accent focus:outline-none px-0 py-3.5 text-[16px] text-ink-primary placeholder:text-ink-secondary/75 transition-colors rounded-none';

  const mobileFieldClasses =
    'w-full text-[16px] py-3.5 px-4 rounded-xl bg-canvas border border-[var(--border-subtle)] text-ink-primary placeholder:text-ink-secondary/75 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors';

  return (
    <section
      id="contact"
      className="bg-tonal relative py-12 px-5 pb-16 lg:py-24 lg:px-0 lg:pb-32"
    >
      {/* ================================================================
          MOBILE & TABLET CONTACT (< 1024px)
          ================================================================ */}
      <div className="lg:hidden">
        <SectionTitle
          indexLabel="05 — Commission"
          title="Let's Build Something"
          accentText="Enduring"
          description="Reach our Karachi office directly or send your project requirements below."
        />

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href="tel:+923214853051"
            className="min-h-[74px] rounded-2xl bg-canvas/85 border border-[var(--border-subtle)] p-4 flex flex-col justify-between hover:border-accent transition-all duration-200 active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Call Us
              </span>
              <Phone size={15} strokeWidth={1.5} className="text-accent" />
            </div>
            <span className="font-display text-[14px] font-semibold text-ink-primary mt-2">
              +92 321 4853051
            </span>
          </a>

          <a
            href="mailto:binqasim.enterprises.pk@gmail.com"
            className="min-h-[74px] rounded-2xl bg-canvas/85 border border-[var(--border-subtle)] p-4 flex flex-col justify-between hover:border-accent transition-all duration-200 active:scale-[0.98] min-w-0"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                Email Us
              </span>
              <Mail size={15} strokeWidth={1.5} className="text-accent" />
            </div>
            <span className="font-display text-[13px] font-semibold text-ink-primary truncate mt-2">
              binqasim.enterprises.pk
            </span>
          </a>
        </div>

        <div className="mt-3 rounded-2xl bg-canvas/60 border border-[var(--border-subtle)] p-4 flex items-start gap-3">
          <MapPin size={16} strokeWidth={1.5} className="text-accent shrink-0 mt-0.5" />
          <p className="font-sans text-[13px] text-ink-secondary leading-[1.6]">
            House # 998, 1st floor, Allah Wala Town, near Sufaid Masjid, Korangi Crossing, Karachi
          </p>
        </div>

        <form
          name="contact"
          method="POST"
          data-netlify="true"
          onSubmit={handleSubmit}
          className="mt-7 space-y-4"
        >
          <input type="hidden" name="form-name" value="contact" />

          <div>
            <label
              htmlFor="mobile-contact-name"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1.5"
            >
              Full Name *
            </label>
            <input
              type="text"
              id="mobile-contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={mobileFieldClasses}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label
              htmlFor="mobile-contact-email"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1.5"
            >
              Email Address *
            </label>
            <input
              type="email"
              id="mobile-contact-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={mobileFieldClasses}
              placeholder="name@company.com"
            />
          </div>

          <div>
            <label
              htmlFor="mobile-contact-phone"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1.5"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="mobile-contact-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={mobileFieldClasses}
              placeholder="+92 3XX XXXXXXX"
            />
          </div>

          <div>
            <label
              htmlFor="mobile-contact-service"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1.5"
            >
              Discipline
            </label>
            <select
              id="mobile-contact-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={mobileFieldClasses}
            >
              <option value="">Select a service</option>
              <option value="residential">Residential Construction</option>
              <option value="commercial">Commercial Construction</option>
              <option value="industrial">Industrial Projects</option>
              <option value="renovation">Renovation Services</option>
              <option value="project-management">Project Management</option>
              <option value="consulting">Construction Consulting</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="mobile-contact-message"
              className="block font-sans text-[12px] font-medium text-ink-secondary mb-1.5"
            >
              Project Brief &amp; Scope *
            </label>
            <textarea
              id="mobile-contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className={mobileFieldClasses}
              placeholder="Plot size, location, turnkey or grey-structure requirements..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-6 py-3.5 rounded-full transition-all duration-200 active:scale-[0.98] disabled:opacity-60"
          >
            <span>{isSubmitting ? 'Dispatching...' : 'Send Project Brief'}</span>
            <ArrowRight size={15} strokeWidth={1.5} />
          </button>

          {submissionStatus && (
            <div
              role="status"
              className={`p-4 rounded-2xl border font-sans text-[14px] flex items-start gap-3 ${
                submissionStatus.type === 'error'
                  ? 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
                  : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
              }`}
            >
              {submissionStatus.type === 'error' ? (
                <AlertCircle size={17} strokeWidth={1.5} className="shrink-0 mt-0.5 text-red-500" />
              ) : (
                <CheckCircle2 size={17} strokeWidth={1.5} className="shrink-0 mt-0.5 text-emerald-500" />
              )}
              <span>{submissionStatus.message}</span>
            </div>
          )}
        </form>

        <div className="mt-8 rounded-2xl overflow-hidden border border-[var(--border-subtle)]">
          <iframe
            title="Bin Qasim Enterprises Location Map (Mobile)"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.695952668564!2d67.1491718741498!3d24.84000304543788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33a79d1c3852d%3A0x62661a3a58e8e34a!2sAllah%20Wala%20Town%2C%20Korangi%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1724410123456!5m2!1sen!2s"
            className="w-full h-[240px] border-0 transition-[filter] duration-500"
            style={{
              filter:
                theme === 'dark'
                  ? 'grayscale(100%) invert(92%) contrast(88%)'
                  : 'grayscale(85%) sepia(15%) contrast(95%)',
            }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* ================================================================
          DESKTOP CONTACT (>= 1024px)
          ================================================================ */}
      <div className="hidden lg:block container mx-auto px-8">
        <div className="grid grid-cols-12 gap-16 items-start">
          <div className="col-span-5">
            <SectionTitle
              indexLabel="05 — Commission"
              title="Let's Build Something"
              accentText="Enduring"
              description="Share your plot size, structural scope, or commercial timeline with our Karachi office."
            />

            <div className="mt-10 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              <div className="py-5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary mb-1.5">
                  Telephone
                </span>
                <a
                  href="tel:+923214853051"
                  className="font-display text-[1.35rem] font-semibold tracking-[-0.02em] text-ink-primary hover:text-accent transition-colors"
                >
                  +92 321 4853051
                </a>
              </div>

              <div className="py-5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary mb-1.5">
                  Email Dispatch
                </span>
                <a
                  href="mailto:binqasim.enterprises.pk@gmail.com"
                  className="font-display text-[1.2rem] font-semibold tracking-[-0.02em] text-ink-primary hover:text-accent transition-colors break-all"
                >
                  binqasim.enterprises.pk@gmail.com
                </a>
              </div>

              <div className="py-5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary mb-1.5">
                  Karachi Headquarters
                </span>
                <p className="font-sans text-[15px] text-ink-primary leading-[1.7] max-w-[58ch]">
                  House # 998, 1st floor, Allah Wala Town,
                  <br />
                  near Sufaid Masjid, Korangi Crossing,
                  <br />
                  Karachi, Pakistan
                </p>
              </div>

              <div className="py-5">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary mb-1.5">
                  Studio Hours
                </span>
                <p className="font-sans text-[15px] text-ink-primary">
                  Monday – Saturday · 09:00 – 18:00 PKT
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-7 pt-4">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              <input type="hidden" name="form-name" value="contact" />

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={underlineFieldClasses}
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={underlineFieldClasses}
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={underlineFieldClasses}
                    placeholder="+92 3XX XXXXXXX"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
                  >
                    Discipline
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${underlineFieldClasses} cursor-pointer`}
                  >
                    <option value="" className="bg-canvas text-ink-primary">
                      Select a service
                    </option>
                    <option value="residential" className="bg-canvas text-ink-primary">
                      Residential Construction
                    </option>
                    <option value="commercial" className="bg-canvas text-ink-primary">
                      Commercial Construction
                    </option>
                    <option value="industrial" className="bg-canvas text-ink-primary">
                      Industrial Projects
                    </option>
                    <option value="renovation" className="bg-canvas text-ink-primary">
                      Renovation Services
                    </option>
                    <option value="project-management" className="bg-canvas text-ink-primary">
                      Project Management
                    </option>
                    <option value="consulting" className="bg-canvas text-ink-primary">
                      Construction Consulting
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-sans text-[12px] font-medium text-ink-secondary mb-1"
                >
                  Project Brief &amp; Scope *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className={underlineFieldClasses}
                  placeholder="Share plot size, location, turnkey or grey-structure requirements..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-hover text-[#F6F3EE] font-sans text-[13px] font-medium tracking-[0.01em] px-8 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Dispatching...' : 'Send Project Brief'}</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>

              {submissionStatus && (
                <div
                  role="status"
                  className={`p-4 rounded-2xl border font-sans text-[14px] flex items-start gap-3 ${
                    submissionStatus.type === 'error'
                      ? 'bg-red-500/10 border-red-500/40 text-red-700 dark:text-red-300'
                      : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {submissionStatus.type === 'error' ? (
                    <AlertCircle size={17} strokeWidth={1.5} className="shrink-0 mt-0.5 text-red-500" />
                  ) : (
                    <CheckCircle2 size={17} strokeWidth={1.5} className="shrink-0 mt-0.5 text-emerald-500" />
                  )}
                  <span>{submissionStatus.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="mt-20 rounded-[2rem] overflow-hidden border border-[var(--border-subtle)]">
          <iframe
            title="Bin Qasim Enterprises Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.695952668564!2d67.1491718741498!3d24.84000304543788!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33a79d1c3852d%3A0x62661a3a58e8e34a!2sAllah%20Wala%20Town%2C%20Korangi%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1724410123456!5m2!1sen!2s"
            className="w-full h-[420px] border-0 transition-[filter] duration-500"
            style={{
              filter:
                theme === 'dark'
                  ? 'grayscale(100%) invert(92%) contrast(88%)'
                  : 'grayscale(85%) sepia(15%) contrast(95%)',
            }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
