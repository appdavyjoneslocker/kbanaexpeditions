import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2, X } from 'lucide-react';

export type ContactChannel = 'WhatsApp' | 'Mail' | 'Instagram';
export type Destination2027 = 'Mar Rojo' | 'Raja Ampat' | 'Puedo ir a los dos';

interface RegistrationSectionProps {
  selectedDestination?: Destination2027;
  focusTrigger?: number;
  theme?: 'dark' | 'light';
}

interface FormValues {
  fullName: string;
  channel: ContactChannel;
  contact: string;
  destination: Destination2027;
}

interface FormErrors {
  fullName?: string;
  contact?: string;
}

const CONTACT_CHANNELS: ContactChannel[] = ['WhatsApp', 'Mail', 'Instagram'];
const DESTINATIONS_2027: Destination2027[] = [
  'Mar Rojo',
  'Raja Ampat',
  'Puedo ir a los dos',
];

const STORAGE_KEY = 'kbana_registration_v1';
const RECIPIENT_EMAIL = 'kbanaexpeditionsweb@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;

export function RegistrationSection({
  selectedDestination = 'Mar Rojo',
  focusTrigger = 0,
  theme = 'dark',
}: RegistrationSectionProps) {
  const isLight = theme === 'light';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    channel: 'WhatsApp',
    contact: '',
    destination: selectedDestination,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      destination: selectedDestination,
    }));
  }, [selectedDestination]);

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
        const parsed = JSON.parse(saved) as FormValues;
        if (parsed.fullName || parsed.contact) {
          setValues((prev) => ({
            ...prev,
            ...parsed,
          }));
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

  const contactPlaceholder = {
    WhatsApp: 'Ej. +54 9 11 2345 6789 / +34 600 000 000',
    Mail: 'Ej. nombre@correo.com',
    Instagram: 'Ej. @tu_usuario',
  }[values.channel];

  const contactAutoComplete = {
    WhatsApp: 'tel',
    Mail: 'email',
    Instagram: 'username',
  }[values.channel];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.fullName.trim();
    const trimmedContact = values.contact.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Ingresá tu nombre completo.';
    }

    if (!trimmedContact) {
      nextErrors.contact = 'Ingresá un contacto válido para poder escribirte.';
    } else if (values.channel === 'Mail') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedContact)) {
        nextErrors.contact = 'Revisá el formato del correo electrónico.';
      }
    } else if (values.channel === 'WhatsApp') {
      const digitsOnly = trimmedContact.replace(/[^\d]/g, '');
      if (digitsOnly.length < 8) {
        nextErrors.contact =
          'Incluí el código de país y un número de teléfono válido.';
      }
    } else if (values.channel === 'Instagram') {
      if (trimmedContact.length < 2) {
        nextErrors.contact = 'Indicá tu usuario de Instagram.';
      }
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
      } else if (validationErrors.contact) {
        contactInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        contactInputRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    const cleanSubmission: FormValues = {
      ...values,
      fullName: values.fullName.trim(),
      contact: values.contact.trim(),
    };

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('Nombre completo', cleanSubmission.fullName);
      formData.append('Canal de contacto preferido', cleanSubmission.channel);
      formData.append('Contacto', cleanSubmission.contact);
      formData.append('Destino 2027', cleanSubmission.destination);
      formData.append(
        '_subject',
        `Nueva preinscripción KBANA — ${cleanSubmission.destination} (${cleanSubmission.fullName})`
      );
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');
      formData.append('_url', window.location.href);

      if (cleanSubmission.channel === 'Mail') {
        formData.append('_replyto', cleanSubmission.contact);
      }

      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        referrerPolicy: 'no-referrer-when-downgrade',
        body: formData,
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
    } catch {
      setSubmitError(
        'No pudimos enviar tus datos en este momento. Revisá tu conexión e intentá nuevamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const completedSteps =
    (values.fullName.trim().length >= 2 ? 1 : 0) +
    1 +
    (values.contact.trim().length >= 2 ? 1 : 0) +
    1;

  const hasUserInput =
    values.fullName.trim().length > 0 || values.contact.trim().length > 0;

  const validateSingleField = (field: 'fullName' | 'contact') => {
    const allErrors = validate();
    setErrors((prev) => ({
      ...prev,
      [field]: allErrors[field],
    }));
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      channel: 'WhatsApp',
      contact: '',
      destination: 'Mar Rojo',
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

  const sectionBg = isLight
    ? 'bg-[#FFFFFF] text-[#0A0A0A] border-black/10 theme-light'
    : 'bg-[#000000] text-[#F4F4F0] border-white/[0.12]';
  const borderClass = isLight ? 'border-black/[0.12]' : 'border-white/[0.12]';
  const divideClass = isLight ? 'divide-black/[0.12]' : 'divide-white/[0.12]';
  const mutedText = isLight ? 'text-[#525252]' : 'text-[#A3A39E]';
  const primaryText = isLight ? 'text-[#0A0A0A]' : 'text-[#F4F4F0]';
  const progressBarColor = isLight ? 'bg-[#0A0A0A]' : 'bg-[#F4F4F0]';
  const inputBase = isLight
    ? 'bg-[#FFFFFF] text-[#0A0A0A] placeholder:text-[#737373] caret-[#0A0A0A]'
    : 'bg-[#000000] text-[#F4F4F0] placeholder:text-[#A3A39E]/55 caret-[#F4F4F0]';
  const inputBorderNormal = isLight
    ? 'border-black/25 focus:border-[#0A0A0A]'
    : 'border-white/[0.22] focus:border-[#F4F4F0]';
  const inputBorderError = isLight
    ? 'border-red-600 focus:border-red-700'
    : 'border-[#FCA5A5]/70 focus:border-[#FCA5A5]';
  const errorText = isLight ? 'text-red-600' : 'text-[#FCA5A5]';

  return (
    <section
      id="inscripcion"
      className={`relative scroll-mt-16 border-t px-6 py-10 sm:px-8 sm:py-18 ${sectionBg}`}
    >
      <span id="form" aria-hidden="true" className="absolute top-0 left-0" />
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`relative pb-6 sm:pb-10 border-b ${borderClass}`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-2 sm:gap-3 font-mono uppercase tracking-[0.15em] text-[11px] sm:text-xs mb-4 sm:mb-6 ${mutedText}`}
          >
            <span>Preinscripción · Lista prioritaria 2027</span>
            <span className="tabular-nums">
              {isModalOpen
                ? 'Completado · 4 / 4'
                : `Progreso · ${completedSteps} / 4 · * Obligatorio`}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 min-w-0 space-y-2">
              <h2
                className={`kbana-type text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] [text-wrap:balance] ${primaryText}`}
              >
                En la valija van las aletas
              </h2>
              <p className={`kbana-script text-xl sm:text-2xl ${mutedText}`}>
                El próximo destino empieza acá
              </p>
            </div>
            <div className="lg:col-span-5 min-w-0">
              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isLight ? 'text-[#262626]' : 'text-[#F4F4F0]/85'
                }`}
              >
                ¿Mar Rojo o Raja Ampat? Dejanos tu contacto y te contamos cuándo y dónde nos vamos a bucear.
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`absolute bottom-[-1px] left-0 h-[2px] transition-all duration-300 ease-out ${progressBarColor}`}
            style={{
              width: `${((isModalOpen ? 4 : completedSteps) / 4) * 100}%`,
            }}
          />
        </motion.div>

        {/* 2-Column Editorial Form Layout (Form first on mobile, sidebar below) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 pt-6 sm:pt-12">
          {/* Logbook Context: Left on Desktop, Below Form on Mobile */}
          <div className="lg:col-span-4 min-w-0 order-2 lg:order-1 space-y-4 sm:space-y-8 pt-2 lg:pt-0">
            <div className={`border-b pb-4 sm:pb-8 space-y-1.5 sm:space-y-3 ${borderClass}`}>
              <p
                className={`font-mono uppercase tracking-[0.15em] text-xs ${primaryText}`}
              >
                01 · Sin compromiso
              </p>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                Anotarte no implica pago inmediato. Nos sirve para organizar el grupo según tu nivel y escribirte antes de abrir plazas públicas.
              </p>
            </div>

            <div className={`border-b pb-4 sm:pb-8 space-y-1.5 sm:space-y-3 ${borderClass}`}>
              <p
                className={`font-mono uppercase tracking-[0.15em] text-xs ${primaryText}`}
              >
                02 · Primera mitad del 2027
              </p>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                Elegí si priorizás Mar Rojo, Raja Ampat o si estás listo para sumarte a las dos expediciones.
              </p>
            </div>

            <div className="space-y-1.5 sm:space-y-3">
              <p
                className={`font-mono uppercase tracking-[0.15em] text-xs ${primaryText}`}
              >
                03 · Contacto directo
              </p>
              <p className={`text-sm leading-relaxed ${mutedText}`}>
                Te contactamos directamente por WhatsApp, Mail o Instagram con fechas, barco y dossier completo.
              </p>
            </div>
          </div>

          {/* Editorial Form: First on Mobile, Right on Desktop */}
          <div className="lg:col-span-8 min-w-0 order-1 lg:order-2">
            <form
              onSubmit={handleSubmit}
              noValidate
              className={`border-t border-b divide-y ${borderClass} ${divideClass}`}
            >
              {/* Field 1: Nombre completo */}
              <div className="py-4 sm:py-7">
                <label
                  htmlFor="kbana-full-name"
                  className={`block font-mono uppercase tracking-[0.15em] text-xs mb-2.5 sm:mb-3.5 ${primaryText}`}
                >
                  01 · Nombre completo *
                </label>
                <input
                  ref={nameInputRef}
                  id="kbana-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.fullName}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, fullName: e.target.value }));
                    if (errors.fullName) {
                      setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }
                  }}
                  onBlur={() => validateSingleField('fullName')}
                  placeholder="Tu respuesta"
                  className={`w-full border text-base sm:text-lg px-3.5 sm:px-4 py-3 sm:py-3.5 outline-none transition-colors rounded-none ${inputBase} ${
                    errors.fullName ? inputBorderError : inputBorderNormal
                  }`}
                />
                {errors.fullName && (
                  <p className={`mt-2 font-mono text-xs ${errorText}`}>
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Field 2: ¿Dónde preferís que te contactemos? */}
              <div className="py-4 sm:py-7">
                <span
                  className={`block font-mono uppercase tracking-[0.15em] text-xs mb-3 sm:mb-4 ${primaryText}`}
                >
                  02 · ¿Dónde preferís que te contactemos? *
                </span>
                <div
                  role="radiogroup"
                  aria-label="¿Dónde preferís que te contactemos?"
                  className="grid grid-cols-3 gap-2 sm:gap-3"
                >
                  {CONTACT_CHANNELS.map((channel) => {
                    const active = values.channel === channel;
                    return (
                      <button
                        key={channel}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setValues((prev) => ({ ...prev, channel }));
                          if (errors.contact) {
                            setErrors((prev) => ({ ...prev, contact: undefined }));
                          }
                        }}
                        className={`py-3 sm:py-3.5 px-2 sm:px-4 text-center sm:text-left font-mono uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[11px] sm:text-xs transition-colors cursor-pointer border flex items-center justify-center sm:justify-between min-w-0 ${
                          active
                            ? isLight
                              ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A] font-medium'
                              : 'bg-[#FFFFFF] text-[#000000] border-[#FFFFFF] font-medium'
                            : isLight
                              ? 'bg-transparent text-[#0A0A0A] border-black/25 hover:border-black/60'
                              : 'bg-transparent text-[#F4F4F0] border-white/[0.2] hover:border-white/[0.5]'
                        }`}
                      >
                        <span className="truncate">{channel}</span>
                        <span aria-hidden="true" className="hidden sm:inline">
                          {active ? '●' : '○'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Field 3: Déjanos tu contacto */}
              <div className="py-4 sm:py-7">
                <label
                  htmlFor="kbana-contact"
                  className={`block font-mono uppercase tracking-[0.15em] text-xs mb-2.5 sm:mb-3.5 leading-relaxed ${primaryText}`}
                >
                  03 · Déjanos tu contacto. Recordá incluir el código de país si es por WhatsApp *
                </label>
                <input
                  ref={contactInputRef}
                  id="kbana-contact"
                  name={
                    values.channel === 'Mail'
                      ? 'kbana_contact_email'
                      : values.channel === 'Instagram'
                        ? 'kbana_contact_instagram'
                        : 'kbana_contact_whatsapp'
                  }
                  type={values.channel === 'Mail' ? 'email' : 'text'}
                  inputMode={
                    values.channel === 'WhatsApp'
                      ? 'tel'
                      : values.channel === 'Mail'
                        ? 'email'
                        : 'text'
                  }
                  autoComplete={contactAutoComplete}
                  required
                  value={values.contact}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, contact: e.target.value }));
                    if (errors.contact) {
                      setErrors((prev) => ({ ...prev, contact: undefined }));
                    }
                  }}
                  onBlur={() => validateSingleField('contact')}
                  placeholder={contactPlaceholder}
                  className={`w-full border text-base sm:text-lg px-3.5 sm:px-4 py-3 sm:py-3.5 outline-none transition-colors rounded-none ${inputBase} ${
                    errors.contact ? inputBorderError : inputBorderNormal
                  }`}
                />
                {errors.contact && (
                  <p className={`mt-2 font-mono text-xs ${errorText}`}>
                    {errors.contact}
                  </p>
                )}
              </div>

              {/* Field 4: Destino 2027 */}
              <div className="py-4 sm:py-7">
                <span
                  className={`block font-mono uppercase tracking-[0.15em] text-xs mb-3 sm:mb-4 leading-relaxed ${primaryText}`}
                >
                  04 · ¿Qué destino te interesa más para viajar en la primera mitad del 2027? *
                </span>
                <div
                  role="radiogroup"
                  aria-label="¿Qué destino te interesa más para viajar en la primera mitad del 2027?"
                  className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3"
                >
                  {DESTINATIONS_2027.map((dest, idx) => {
                    const active = values.destination === dest;
                    return (
                      <button
                        key={dest}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() =>
                          setValues((prev) => ({ ...prev, destination: dest }))
                        }
                        className={`py-3 sm:py-3.5 px-3 sm:px-4 text-left font-mono uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[11px] sm:text-xs transition-colors cursor-pointer border flex items-center justify-between gap-2 min-w-0 ${
                          idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          active
                            ? isLight
                              ? 'bg-[#0A0A0A] text-[#FFFFFF] border-[#0A0A0A] font-medium'
                              : 'bg-[#FFFFFF] text-[#000000] border-[#FFFFFF] font-medium'
                            : isLight
                              ? 'bg-transparent text-[#0A0A0A] border-black/25 hover:border-black/60'
                              : 'bg-transparent text-[#F4F4F0] border-white/[0.2] hover:border-white/[0.5]'
                        }`}
                      >
                        <span>{dest}</span>
                        <span aria-hidden="true">{active ? '●' : '○'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Closing Message & Actions */}
              <div className="py-5 sm:py-8 space-y-4">
                {submitError && (
                  <p role="alert" className={`font-mono text-xs ${errorText}`}>
                    {submitError}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                  <p className={`text-sm max-w-sm leading-relaxed ${mutedText}`}>
                    ¡Gracias por anotarte! Nos vemos en el azul, pero antes te escribimos.
                  </p>

                  <div className="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`group w-full sm:w-auto inline-flex items-center justify-center gap-2 disabled:opacity-75 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors duration-150 cursor-pointer disabled:cursor-wait ${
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
                          <span
                            aria-hidden="true"
                            className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                          >
                            →
                          </span>
                        </>
                      )}
                    </button>

                    {hasUserInput && (
                      <button
                        type="button"
                        onClick={handleReset}
                        disabled={isSubmitting}
                        className={`font-mono uppercase tracking-[0.14em] text-[10px] underline underline-offset-4 disabled:opacity-40 transition-opacity cursor-pointer py-1 opacity-65 hover:opacity-100 text-center sm:text-right ${mutedText}`}
                      >
                        Limpiar campos
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="kbana-modal-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                handleCloseAndReset();
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg mx-6 p-8 bg-[#0A0D12] border border-white/15 text-[#F4F4F0]"
            >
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
                Recibimos tus datos. Te escribiremos con toda la info de las expediciones y los próximos pasos.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
