import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronDown, Loader2, X } from 'lucide-react';
import { MinimalArrow } from './MinimalArrow';
import { Reveal } from './Reveal';

export type Destination2027 = 'Mar Rojo' | 'Raja Ampat' | 'Puedo ir a los dos';

interface RegistrationSectionProps {
  selectedDestination?: Destination2027;
  focusTrigger?: number;
  theme?: 'dark' | 'light';
}

interface CountryOption {
  code: string;
  label: string;
  dial: string;
  flag: string;
  placeholder: string;
}

const COUNTRY_OPTIONS: CountryOption[] = [
  { code: 'ES', label: 'España', dial: '+34', flag: '🇪🇸', placeholder: '612 345 678' },
  { code: 'AR', label: 'Argentina', dial: '+54 9', flag: '🇦🇷', placeholder: '11 2345 6789' },
  { code: 'MX', label: 'México', dial: '+52', flag: '🇲🇽', placeholder: '55 1234 5678' },
  { code: 'CL', label: 'Chile', dial: '+56', flag: '🇨🇱', placeholder: '9 1234 5678' },
  { code: 'CO', label: 'Colombia', dial: '+57', flag: '🇨🇴', placeholder: '300 123 4567' },
  { code: 'UY', label: 'Uruguay', dial: '+598', flag: '🇺🇾', placeholder: '91 234 567' },
  { code: 'PE', label: 'Perú', dial: '+51', flag: '🇵🇪', placeholder: '912 345 678' },
  { code: 'EC', label: 'Ecuador', dial: '+593', flag: '🇪🇨', placeholder: '99 123 4567' },
  { code: 'CR', label: 'Costa Rica', dial: '+506', flag: '🇨🇷', placeholder: '8123 4567' },
  { code: 'PA', label: 'Panamá', dial: '+507', flag: '🇵🇦', placeholder: '6123 4567' },
  { code: 'US', label: 'EE. UU.', dial: '+1', flag: '🇺🇸', placeholder: '305 123 4567' },
  { code: 'PT', label: 'Portugal', dial: '+351', flag: '🇵🇹', placeholder: '912 345 678' },
  { code: 'IT', label: 'Italia', dial: '+39', flag: '🇮🇹', placeholder: '312 345 6789' },
  { code: 'FR', label: 'Francia', dial: '+33', flag: '🇫🇷', placeholder: '6 12 34 56 78' },
  { code: 'GB', label: 'Reino Unido', dial: '+44', flag: '🇬🇧', placeholder: '7700 900123' },
  { code: 'DE', label: 'Alemania', dial: '+49', flag: '🇩🇪', placeholder: '151 23456789' },
  { code: 'OTHER', label: 'Otro país', dial: '+', flag: '🌍', placeholder: '+31 6 1234 5678' },
];

interface FormValues {
  fullName: string;
  countryCode: string;
  whatsapp: string;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
}

const DEFAULT_COUNTRY_CODE = 'ES';
const STORAGE_KEY = 'kbana_registration_v3';
const RECIPIENT_EMAIL = 'kbanaexpeditionsweb@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

function getCountry(code: string): CountryOption {
  return (
    COUNTRY_OPTIONS.find((item) => item.code === code) ?? COUNTRY_OPTIONS[0]
  );
}

function buildFullWhatsapp(country: CountryOption, rawNumber: string): string {
  const cleaned = rawNumber.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  if (cleaned.startsWith('+')) {
    return cleaned;
  }
  if (country.code === 'OTHER') {
    return `+${cleaned.replace(/^\+*/, '')}`;
  }
  return `${country.dial} ${cleaned}`;
}

export function RegistrationSection({
  selectedDestination = 'Mar Rojo',
  focusTrigger = 0,
  theme = 'dark',
}: RegistrationSectionProps) {
  const isLight = theme === 'light';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    countryCode: DEFAULT_COUNTRY_CODE,
    whatsapp: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const whatsappInputRef = useRef<HTMLInputElement>(null);

  const selectedCountry = getCountry(values.countryCode);

  useEffect(() => {
    if (focusTrigger > 0 && !isModalOpen) {
      const timer = setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [focusTrigger, isModalOpen]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormValues>;
        if (parsed.fullName || parsed.whatsapp || parsed.countryCode) {
          setValues({
            fullName: parsed.fullName ?? '',
            countryCode:
              parsed.countryCode &&
              COUNTRY_OPTIONS.some((c) => c.code === parsed.countryCode)
                ? parsed.countryCode
                : DEFAULT_COUNTRY_CODE,
            whatsapp: parsed.whatsapp ?? '',
          });
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseAndReset();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.fullName.trim();
    const trimmedWhatsapp = values.whatsapp.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Ingresá tu nombre completo.';
    }

    const digitsOnly = trimmedWhatsapp.replace(/[^\d]/g, '');
    const minDigits =
      values.countryCode === 'OTHER' || trimmedWhatsapp.startsWith('+') ? 8 : 7;

    if (!trimmedWhatsapp || digitsOnly.length < minDigits) {
      nextErrors.whatsapp = 'Ingresá un número de WhatsApp válido.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.fullName) {
        nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        nameInputRef.current?.focus({ preventScroll: true });
      } else if (validationErrors.whatsapp) {
        whatsappInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        whatsappInputRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    const cleanSubmission: FormValues = {
      fullName: values.fullName.trim(),
      countryCode: values.countryCode,
      whatsapp: values.whatsapp.trim(),
    };
    const fullWhatsapp = buildFullWhatsapp(selectedCountry, cleanSubmission.whatsapp);

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const payload = new URLSearchParams();
      payload.append('Nombre completo', cleanSubmission.fullName);
      payload.append('WhatsApp', fullWhatsapp);
      payload.append('Destino de interés', selectedDestination);
      payload.append(
        '_subject',
        `Nueva preinscripción KBANA — ${selectedDestination} (${cleanSubmission.fullName})`
      );
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        referrerPolicy: 'no-referrer-when-downgrade',
        body: payload,
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      const isActivationPending =
        typeof data?.message === 'string' &&
        data.message.toLowerCase().includes('activation');

      const isAccepted =
        response.ok &&
        (data?.success === true ||
          data?.success === 'true' ||
          isActivationPending);

      if (!isAccepted) {
        throw new Error(
          data?.message || 'No se pudo completar el envío del formulario.'
        );
      }

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanSubmission));
      } catch {
        // Ignore storage write errors
      }

      setIsModalOpen(true);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setSubmitError(
          'El envío está tardando más de lo normal. Intentá nuevamente en unos segundos.'
        );
      } else {
        setSubmitError(
          'No pudimos enviar tus datos en este momento. Revisá tu conexión e intentá nuevamente.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const whatsappDigits = values.whatsapp.replace(/[^\d]/g, '');
  const minDigitsForProgress =
    values.countryCode === 'OTHER' || values.whatsapp.trim().startsWith('+')
      ? 8
      : 7;

  const completedSteps =
    (values.fullName.trim().length >= 2 ? 1 : 0) +
    (whatsappDigits.length >= minDigitsForProgress ? 1 : 0);

  const hasUserInput =
    values.fullName.trim().length > 0 || values.whatsapp.trim().length > 0;

  const validateSingleField = (field: 'fullName' | 'whatsapp') => {
    const allErrors = validate();
    setErrors((prev) => ({
      ...prev,
      [field]: allErrors[field],
    }));
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      countryCode: DEFAULT_COUNTRY_CODE,
      whatsapp: '',
    });
    setErrors({});
    setSubmitError(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage clear errors
    }
  };

  const handleCloseAndReset = () => {
    setIsModalOpen(false);
    handleReset();
  };

  const borderClass = isLight ? 'border-black/[0.12]' : 'border-white/[0.12]';
  const mutedText = isLight ? 'text-[#525252]' : 'text-[#A3A39E]';
  const primaryText = isLight ? 'text-[#0A0A0A]' : 'text-[#F4F4F0]';
  const progressBarColor = isLight ? 'bg-[#0A0A0A]' : 'bg-[#F4F4F0]';
  const fieldSurface = isLight ? 'bg-[#FFFFFF]' : 'bg-[#000000]';
  const inputText = isLight
    ? 'text-[#0A0A0A] placeholder:text-[#737373] caret-[#0A0A0A]'
    : 'text-[#F4F4F0] placeholder:text-[#A3A39E]/70 caret-[#F4F4F0]';
  const inputBorderNormal = isLight
    ? 'border-black/25 focus:border-[#0A0A0A] focus-within:border-[#0A0A0A]'
    : 'border-white/[0.22] focus:border-[#F4F4F0] focus-within:border-[#F4F4F0]';
  const inputBorderError = isLight
    ? 'border-red-600 focus:border-red-700 focus-within:border-red-700'
    : 'border-[#FCA5A5]/70 focus:border-[#FCA5A5] focus-within:border-[#FCA5A5]';
  const dividerRight = isLight ? 'border-r-black/15' : 'border-r-white/[0.18]';
  const errorText = isLight ? 'text-red-600' : 'text-[#FCA5A5]';
  const optionStyle = isLight
    ? 'bg-[#FFFFFF] text-[#0A0A0A]'
    : 'bg-[#111110] text-[#F4F4F0]';

  return (
    <section
      id="inscripcion"
      className={`relative scroll-mt-16 border-t px-6 py-12 sm:px-8 sm:py-18 lg:py-22 ${
        isLight
          ? 'bg-[#FFFFFF] text-[#0A0A0A] border-black/10 theme-light'
          : 'bg-[#000000] text-[#F4F4F0] border-white/[0.12]'
      }`}
    >
      <span id="form" aria-hidden="true" className="absolute top-0 left-0" />
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <Reveal className={`relative pb-6 sm:pb-10 border-b ${borderClass}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 min-w-0">
              <h2
                className={`kbana-type text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] [text-wrap:balance] ${primaryText}`}
              >
                Enterate antes que nadie
              </h2>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isLight ? 'text-[#262626]' : 'text-[#F4F4F0]/85'
                }`}
              >
                Dejanos tus datos y te escribimos por WhatsApp apenas abran los cupos.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out ${progressBarColor}`}
            style={{
              width: `${((isModalOpen ? 2 : completedSteps) / 2) * 100}%`,
            }}
          />
        </Reveal>

        {/* Minimal 2-Field Form */}
        <div className="max-w-2xl pt-8 sm:pt-12">
          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            <div>
              <input
                ref={nameInputRef}
                id="kbana-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                aria-label="Nombre completo"
                value={values.fullName}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) {
                    setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }
                }}
                onBlur={() => validateSingleField('fullName')}
                placeholder="Nombre completo"
                className={`w-full min-h-[54px] border text-base sm:text-lg px-4 py-3.5 outline-none transition-colors rounded-none ${fieldSurface} ${inputText} ${
                  errors.fullName ? inputBorderError : inputBorderNormal
                }`}
              />
              {errors.fullName && (
                <p className={`mt-2 font-mono text-xs ${errorText}`}>
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <div
                className={`w-full min-h-[54px] border flex items-stretch transition-colors rounded-none ${fieldSurface} ${
                  errors.whatsapp ? inputBorderError : inputBorderNormal
                }`}
              >
                <div
                  className={`relative shrink-0 flex items-center gap-1.5 pl-3.5 pr-2.5 border-r select-none transition-colors ${dividerRight} ${
                    isLight ? 'hover:bg-black/[0.03]' : 'hover:bg-white/[0.04]'
                  }`}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {selectedCountry.flag}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-sm sm:text-[15px] tabular-nums whitespace-nowrap ${primaryText}`}
                  >
                    {selectedCountry.dial}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 shrink-0 opacity-65 ${primaryText}`}
                  />
                  <select
                    aria-label="Prefijo de país para WhatsApp"
                    value={values.countryCode}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, countryCode: e.target.value }));
                      if (errors.whatsapp) {
                        setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                      }
                      whatsappInputRef.current?.focus({ preventScroll: true });
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    {COUNTRY_OPTIONS.map((country) => (
                      <option
                        key={country.code}
                        value={country.code}
                        className={optionStyle}
                      >
                        {country.flag} {country.label} ({country.dial})
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  ref={whatsappInputRef}
                  id="kbana-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  aria-label="Número de WhatsApp"
                  value={values.whatsapp}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, whatsapp: e.target.value }));
                    if (errors.whatsapp) {
                      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                    }
                  }}
                  onBlur={() => validateSingleField('whatsapp')}
                  placeholder={selectedCountry.placeholder}
                  className={`flex-1 min-w-0 bg-transparent text-base sm:text-lg px-4 py-3.5 outline-none rounded-none ${inputText}`}
                />
              </div>

              {errors.whatsapp && (
                <p className={`mt-2 font-mono text-xs ${errorText}`}>
                  {errors.whatsapp}
                </p>
              )}
            </div>

            {submitError && (
              <p role="alert" className={`font-mono text-xs ${errorText}`}>
                {submitError}
              </p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 disabled:opacity-75 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors duration-150 cursor-pointer disabled:cursor-wait ${
                  isLight
                    ? 'bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000]'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <span>Enviar</span>
                    <MinimalArrow />
                  </>
                )}
              </button>

              {hasUserInput && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={isSubmitting}
                  className={`font-mono uppercase tracking-[0.14em] text-[10px] underline underline-offset-4 disabled:opacity-40 transition-opacity cursor-pointer py-1 opacity-65 hover:opacity-100 text-center sm:text-left ${mutedText}`}
                >
                  Limpiar campos
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="kbana-modal-title"
          className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCloseAndReset();
            }
          }}
        >
          <div className="modal-card relative w-full max-w-lg mx-6 p-8 bg-[#0A0D12] border border-white/15 text-[#F4F4F0]">
            <button
              type="button"
              onClick={handleCloseAndReset}
              aria-label="Cerrar confirmación y reiniciar formulario"
              className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center text-[#A3A39E] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E] pr-10 mb-5">
              Solicitud recibida · KBANA
            </p>

            <h3
              id="kbana-modal-title"
              className="kbana-type text-xl sm:text-2xl text-white leading-[1.15] mb-4"
            >
              ¡Listo! Ya estás en el radar.
            </h3>

            <p className="text-sm sm:text-base text-[#F4F4F0]/80 leading-relaxed">
              Recibimos tus datos. Te vamos a escribir por WhatsApp con toda la info de las expediciones y los próximos pasos.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
