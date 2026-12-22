import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Loader2,
  LogOut,
  MessageCircle,
  RefreshCw,
  Search,
  Trash2,
} from 'lucide-react';
import { KbanaLogo } from '../components/KbanaLogo';
import { ADMIN_EMAIL, auth, googleProvider, testConnection } from '../lib/firebase';
import {
  deleteInscripcion,
  listInscripciones,
  toggleInscripcionContacted,
  type InscripcionRecord,
} from '../lib/inscripciones';

type StatusFilter = 'all' | 'pending' | 'contacted';

function formatDate(record: InscripcionRecord): string {
  if (!record.createdAt) return 'Recién';
  try {
    const date = record.createdAt.toDate();
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return 'Fecha no disponible';
  }
}

function formatShortDate(record: InscripcionRecord): string {
  if (!record.createdAt) return 'Recién';
  try {
    const date = record.createdAt.toDate();
    const sameYear = date.getFullYear() === new Date().getFullYear();
    const dayMonth = new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      ...(sameYear ? {} : { year: '2-digit' }),
    })
      .format(date)
      .replace(/\./g, '');
    const time = new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
    return `${dayMonth} · ${time}`;
  } catch {
    return '—';
  }
}

function buildWhatsappUrl(record: InscripcionRecord): string {
  const firstName = record.fullName.trim().split(/\s+/)[0] || '';
  const greeting = firstName
    ? `¡Hola ${firstName}! Te escribimos de KBANA Expeditions por tu consulta sobre ${record.destination}.`
    : `¡Hola! Te escribimos de KBANA Expeditions por tu consulta sobre ${record.destination}.`;
  return `https://wa.me/${record.waDigits}?text=${encodeURIComponent(greeting)}`;
}

function escapeCsvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function InscripcionesAdmin() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [emailVerified, setEmailVerified] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [signingInGoogle, setSigningInGoogle] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [sendingVerification, setSendingVerification] = useState(false);
  const [checkingVerification, setCheckingVerification] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);

  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [items, setItems] = useState<InscripcionRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const isAdminEmail =
    Boolean(user) &&
    user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  const isAuthorizedAdmin = isAdminEmail && emailVerified;

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setEmailVerified(Boolean(currentUser?.emailVerified));
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadData = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingList(true);
    setListError(null);
    try {
      const records = await listInscripciones(250);
      setItems(records);
    } catch {
      setListError(
        'No pudimos cargar las inscripciones. Verificá tu conexión o permisos.'
      );
    } finally {
      setLoadingList(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      void loadData();
    }
  }, [authReady, isAuthorizedAdmin, loadData]);

  const handleEmailSignIn = async (e: FormEvent) => {
    e.preventDefault();
    if (signingIn || signingInGoogle) return;

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setAuthError('Ingresá tu mail y contraseña.');
      setAuthNotice(null);
      return;
    }

    setSigningIn(true);
    setAuthError(null);
    setAuthNotice(null);

    try {
      const credential = await signInWithEmailAndPassword(auth, cleanEmail, password);
      setUser(credential.user);
      setEmailVerified(credential.user.emailVerified);
      setPassword('');
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'Falta activar "Correo electrónico/Contraseña" en Firebase Authentication. Mientras tanto podés entrar con Google.'
        );
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password' ||
        code === 'auth/user-not-found'
      ) {
        setAuthError('Mail o contraseña incorrectos.');
      } else if (code === 'auth/invalid-email') {
        setAuthError('Ingresá un mail válido.');
      } else if (code === 'auth/too-many-requests') {
        setAuthError('Demasiados intentos seguidos. Esperá un minuto y probá de nuevo.');
      } else {
        setAuthError('No pudimos iniciar sesión. Intentá nuevamente.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handlePasswordReset = async () => {
    if (sendingReset) return;
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setAuthError('Escribí tu mail arriba para enviarte el link.');
      setAuthNotice(null);
      return;
    }

    setSendingReset(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      setAuthNotice(
        'Te enviamos un mail para crear o restablecer tu contraseña. Revisá tu bandeja de entrada o spam.'
      );
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/invalid-email') {
        setAuthError('Ingresá un mail válido.');
      } else if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'Primero activá "Correo electrónico/Contraseña" en Firebase Authentication.'
        );
      } else {
        setAuthError('No pudimos enviar el correo. Verificá que el usuario exista en Firebase.');
      }
    } finally {
      setSendingReset(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (signingIn || signingInGoogle) return;
    setSigningInGoogle(true);
    setAuthError(null);
    setAuthNotice(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError(null);
      } else {
        setAuthError('No pudimos iniciar sesión con Google. Intentá nuevamente.');
      }
    } finally {
      setSigningInGoogle(false);
    }
  };

  const handleSendVerification = async () => {
    if (!user || sendingVerification) return;
    setSendingVerification(true);
    setVerificationMessage(null);
    try {
      await sendEmailVerification(user);
      setVerificationMessage(
        'Listo, enviamos el mail de verificación. Abrilo, confirmá y volvé a tocar "Ya lo verifiqué".'
      );
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: unknown }).code)
          : '';
      if (code === 'auth/too-many-requests') {
        setVerificationMessage('Ya enviamos un correo hace un momento. Revisá spam.');
      } else {
        setVerificationMessage('No pudimos enviar el correo de verificación. Intentá de nuevo.');
      }
    } finally {
      setSendingVerification(false);
    }
  };

  const handleRefreshVerification = async () => {
    if (!user || checkingVerification) return;
    setCheckingVerification(true);
    setVerificationMessage(null);
    try {
      await user.reload();
      await user.getIdToken(true);
      const verified = Boolean(auth.currentUser?.emailVerified);
      setEmailVerified(verified);
      setUser(auth.currentUser);
      if (!verified) {
        setVerificationMessage(
          'Todavía no figura verificado. Abrí el link que llegó a tu mail y probá de nuevo.'
        );
      }
    } catch {
      setVerificationMessage('No pudimos comprobar el estado. Probá nuevamente.');
    } finally {
      setCheckingVerification(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setItems([]);
    setEmailVerified(false);
    setVerificationMessage(null);
    setAuthError(null);
    setAuthNotice(null);
  };

  const handleToggleContacted = async (record: InscripcionRecord) => {
    setBusyId(record.id);
    const nextValue = !record.contacted;
    try {
      await toggleInscripcionContacted(record.id, nextValue);
      setItems((prev) =>
        prev.map((item) =>
          item.id === record.id ? { ...item, contacted: nextValue } : item
        )
      );
    } catch {
      setListError('No se pudo actualizar el estado. Intentá nuevamente.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteInscripcion(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setExpandedId((prev) => (prev === id ? null : prev));
    } catch {
      setListError('No se pudo eliminar el registro. Intentá nuevamente.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyNumber = async (record: InscripcionRecord) => {
    try {
      await navigator.clipboard.writeText(record.whatsapp);
      setCopiedId(record.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === record.id ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleExportCsv = () => {
    const headers = ['Fecha', 'Nombre', 'WhatsApp', 'Destino', 'Estado'];
    const rows = filteredItems.map((item) => [
      escapeCsvCell(formatDate(item)),
      escapeCsvCell(item.fullName),
      escapeCsvCell(item.whatsapp),
      escapeCsvCell(item.destination),
      escapeCsvCell(item.contacted ? 'Contactado' : 'Pendiente'),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kbana-inscripciones-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const counts = useMemo(() => {
    const contacted = items.filter((item) => item.contacted).length;
    return {
      total: items.length,
      pending: items.length - contacted,
      contacted,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const queryText = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter === 'pending' && item.contacted) return false;
      if (statusFilter === 'contacted' && !item.contacted) return false;
      if (!queryText) return true;
      return (
        item.fullName.toLowerCase().includes(queryText) ||
        item.whatsapp.toLowerCase().includes(queryText) ||
        item.waDigits.includes(queryText) ||
        item.destination.toLowerCase().includes(queryText)
      );
    });
  }, [items, search, statusFilter]);

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#F4F4F0] flex items-center justify-center px-6">
        <Loader2 className="w-6 h-6 animate-spin text-[#A3A39E]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#F4F4F0] flex flex-col justify-center items-center px-5 py-12">
        <div className="w-full max-w-md bg-[#111110] border border-white/[0.12] border-t-2 border-t-[#FFFFFF] p-7 sm:p-9 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <a
              href="/"
              aria-label="Volver al inicio"
              className="inline-flex items-center min-h-[44px]"
            >
              <KbanaLogo size="sm" variant="outline-white" />
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#FFFFFF] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Web</span>
            </a>
          </div>

          <div className="space-y-2.5">
            <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-[#A3A39E]">
              Panel privado
            </p>
            <h1 className="kbana-type text-2xl sm:text-[1.75rem] leading-[1.08] text-[#FFFFFF]">
              Inscripciones
            </h1>
            <p className="text-sm text-[#A3A39E] leading-relaxed">
              Ingresá con tu mail y contraseña autorizados para ver los interesados y escribirles por WhatsApp.
            </p>
          </div>

          <form onSubmit={handleEmailSignIn} noValidate className="space-y-3.5">
            <div>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                aria-label="Correo electrónico"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (authError) setAuthError(null);
                }}
                placeholder="tu@mail.com"
                className="w-full min-h-[50px] bg-[#000000] border border-white/[0.2] focus:border-[#FFFFFF] text-sm sm:text-base text-[#F4F4F0] placeholder:text-[#A3A39E]/60 px-4 py-3 outline-none rounded-none transition-colors"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                required
                aria-label="Contraseña"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (authError) setAuthError(null);
                }}
                placeholder="Contraseña"
                className="w-full min-h-[50px] bg-[#000000] border border-white/[0.2] focus:border-[#FFFFFF] text-sm sm:text-base text-[#F4F4F0] placeholder:text-[#A3A39E]/60 pl-4 pr-12 py-3 outline-none rounded-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                className="absolute right-0 top-0 h-full min-w-[46px] inline-flex items-center justify-center text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {authError && (
              <p role="alert" className="font-mono text-xs text-[#FCA5A5] leading-relaxed">
                {authError}
              </p>
            )}

            {authNotice && (
              <p role="status" className="font-mono text-xs text-[#F4F4F0]/85 leading-relaxed">
                {authNotice}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn || signingInGoogle}
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#E8E8E3] disabled:opacity-70 text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer"
            >
              {signingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Ingresando...</span>
                </>
              ) : (
                <span>Entrar</span>
              )}
            </button>

            <div className="text-center pt-0.5">
              <button
                type="button"
                onClick={() => void handlePasswordReset()}
                disabled={sendingReset}
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors cursor-pointer disabled:opacity-50 py-1"
              >
                {sendingReset ? 'Enviando...' : '¿Olvidaste o no creaste tu contraseña?'}
              </button>
            </div>
          </form>

          <div className="relative flex items-center py-0.5">
            <div className="flex-1 border-t border-white/[0.12]" />
            <span className="px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A3A39E]">
              o
            </span>
            <div className="flex-1 border-t border-white/[0.12]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={signingIn || signingInGoogle}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-white disabled:opacity-60 text-[#F4F4F0] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3 transition-colors cursor-pointer"
          >
            {signingInGoogle ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Conectando...</span>
              </>
            ) : (
              <span>Entrar con Google</span>
            )}
          </button>
        </div>
      </div>
    );
  }

  if (isAdminEmail && !emailVerified) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#F4F4F0] flex flex-col justify-center items-center px-5 py-12">
        <div className="w-full max-w-md bg-[#111110] border border-white/[0.12] border-t-2 border-t-[#FFFFFF] p-7 sm:p-9 space-y-5">
          <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-[#A3A39E]">
            Verificación única
          </p>
          <h1 className="kbana-type text-xl leading-tight text-[#FFFFFF]">
            Confirmá tu correo
          </h1>
          <p className="text-sm text-[#A3A39E] leading-relaxed">
            Para proteger los datos de tus clientes, confirmá por única vez que <span className="text-[#F4F4F0]">{user.email}</span> te pertenece.
          </p>

          {verificationMessage && (
            <p role="status" className="font-mono text-xs text-[#F4F4F0]/85 leading-relaxed">
              {verificationMessage}
            </p>
          )}

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={sendingVerification}
              onClick={() => void handleSendVerification()}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#E8E8E3] disabled:opacity-70 text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors cursor-pointer"
            >
              {sendingVerification ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <span>Enviar correo de verificación</span>
              )}
            </button>

            <button
              type="button"
              disabled={checkingVerification}
              onClick={() => void handleRefreshVerification()}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white disabled:opacity-60 text-[#F4F4F0] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors cursor-pointer"
            >
              {checkingVerification ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Comprobando...</span>
                </>
              ) : (
                <span>Ya lo verifiqué</span>
              )}
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="w-full min-h-[44px] font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthorizedAdmin) {
    return (
      <div className="min-h-screen bg-[#000000] text-[#F4F4F0] flex flex-col justify-center items-center px-5 py-12">
        <div className="w-full max-w-md bg-[#111110] border border-white/[0.12] p-7 sm:p-9 space-y-5">
          <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-[#FCA5A5]">
            Acceso restringido
          </p>
          <h1 className="kbana-type text-xl leading-tight text-[#FFFFFF]">
            Cuenta no autorizada
          </h1>
          <p className="text-sm text-[#A3A39E] leading-relaxed">
            Iniciaste sesión como <span className="text-[#F4F4F0]">{user.email}</span>. Este panel solo está habilitado para <span className="text-[#F4F4F0]">{ADMIN_EMAIL}</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleSignOut}
              className="flex-1 min-h-[48px] bg-[#FFFFFF] text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 cursor-pointer"
            >
              Cambiar cuenta
            </button>
            <a
              href="/"
              className="min-h-[48px] inline-flex items-center justify-center border border-white/25 text-[#F4F4F0] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3 hover:border-white transition-colors"
            >
              Volver
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-[#F4F4F0] selection:bg-[#F4F4F0] selection:text-[#000000]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#000000]/95 backdrop-blur-md border-b border-white/[0.12]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <a href="/" className="shrink-0 inline-flex items-center min-h-[44px]">
              <KbanaLogo size="sm" variant="outline-white" />
            </a>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
              / inscripciones
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loadingList}
              aria-label="Actualizar lista"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-white/20 hover:border-white text-[#F4F4F0] transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loadingList ? 'animate-spin' : ''}`} />
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredItems.length === 0}
              className="min-h-[44px] inline-flex items-center gap-2 border border-white/20 hover:border-white text-[#F4F4F0] text-[11px] font-mono uppercase tracking-[0.12em] px-3 sm:px-4 transition-colors cursor-pointer disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CSV</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              aria-label="Cerrar sesión"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center border border-white/20 hover:border-white text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1160px] mx-auto px-3.5 sm:px-8 py-4 sm:py-9 space-y-3.5 sm:space-y-5">
        {/* Compact Heading */}
        <div className="flex items-end justify-between gap-4 px-0.5">
          <div className="space-y-0.5 sm:space-y-1">
            <h1 className="kbana-type text-[1.35rem] sm:text-[2.2rem] leading-[1.08] text-[#FFFFFF]">
              Inscripciones
            </h1>
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
              Tocá un nombre para ver detalles o borrar
            </p>
          </div>
          <p className="hidden sm:block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E] tabular-nums">
            {counts.pending} pendientes de {counts.total}
          </p>
        </div>

        {/* Search + Filter Tabs with integrated counts */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#A3A39E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar nombre, número o destino..."
              aria-label="Buscar inscripciones"
              className="w-full min-h-[42px] sm:min-h-[44px] bg-[#0E0E0D] border border-white/[0.16] focus:border-[#FFFFFF] text-sm text-[#F4F4F0] placeholder:text-[#A3A39E]/65 pl-9 pr-3 outline-none rounded-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-3 divide-x divide-white/[0.12] border border-white/[0.16] bg-[#0A0A09] shrink-0">
            {(
              [
                { value: 'all', label: 'Todas', count: counts.total },
                { value: 'pending', label: 'Pend.', fullLabel: 'Pendientes', count: counts.pending },
                { value: 'contacted', label: 'Escritos', count: counts.contacted },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setStatusFilter(tab.value)}
                  className={`min-h-[40px] sm:min-h-[44px] px-2 sm:px-4 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.06em] sm:tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                    active
                      ? 'bg-[#FFFFFF] text-[#000000] font-semibold'
                      : 'bg-transparent text-[#A3A39E] hover:text-[#FFFFFF]'
                  }`}
                >
                  {'fullLabel' in tab ? (
                    <>
                      <span className="sm:hidden">{tab.label}</span>
                      <span className="hidden sm:inline">{tab.fullLabel}</span>
                    </>
                  ) : (
                    <span>{tab.label}</span>
                  )}
                  <span
                    className={`tabular-nums ${
                      active ? 'text-[#000000]/70' : 'text-[#A3A39E]/65'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {listError && (
          <p role="alert" className="font-mono text-xs text-[#FCA5A5] px-0.5">
            {listError}
          </p>
        )}

        {/* Compact Hairline-Divided List */}
        {loadingList && items.length === 0 ? (
          <div className="py-16 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#A3A39E]" />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="border border-white/[0.12] bg-[#0B0B0A] py-12 px-5 text-center space-y-1.5">
            <p className="font-mono uppercase tracking-[0.14em] text-xs text-[#A3A39E]">
              Sin resultados
            </p>
            <p className="text-sm text-[#F4F4F0]/75">
              {items.length === 0
                ? 'Todavía no hay inscripciones registradas.'
                : 'No hay registros que coincidan con el filtro actual.'}
            </p>
          </div>
        ) : (
          <ul className="border border-white/[0.14] divide-y divide-white/[0.09] bg-[#0B0B0A]">
            {filteredItems.map((record) => {
              const isBusy = busyId === record.id;
              const isConfirmingDelete = confirmDeleteId === record.id;
              const isExpanded = expandedId === record.id;
              const isCopied = copiedId === record.id;

              return (
                <li
                  key={record.id}
                  className={`transition-colors ${
                    record.contacted ? 'bg-[#070706]' : 'bg-[#0E0E0D]'
                  }`}
                >
                  {/* Primary Compact Row */}
                  <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-5 py-2.5 sm:py-3">
                    {/* Tappable info area (expands details on mobile) */}
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => {
                        setExpandedId((prev) => (prev === record.id ? null : record.id));
                        if (confirmDeleteId === record.id) setConfirmDeleteId(null);
                      }}
                      className="flex-1 min-w-0 text-left cursor-pointer sm:cursor-default focus:outline-none py-0.5"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {!record.contacted && (
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 shrink-0 bg-[#FFFFFF]"
                          />
                        )}
                        <span
                          className={`truncate text-[14.5px] sm:text-[15.5px] leading-tight ${
                            record.contacted
                              ? 'text-[#8E8E88] font-normal'
                              : 'text-[#FFFFFF] font-semibold'
                          }`}
                        >
                          {record.fullName}
                        </span>
                        <span className="hidden md:inline-block shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A39E] border border-white/[0.14] px-1.5 py-0.5 leading-none">
                          {record.destination}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center gap-2 font-mono text-[11px] sm:text-xs text-[#A3A39E] tabular-nums min-w-0">
                        <span
                          className={`truncate ${
                            record.contacted ? 'text-[#8E8E88]' : 'text-[#F4F4F0]/85'
                          }`}
                        >
                          {record.whatsapp}
                        </span>
                        <span aria-hidden="true" className="text-white/25 shrink-0">
                          ·
                        </span>
                        <span className="shrink-0 sm:hidden">
                          {formatShortDate(record)}
                        </span>
                        <span className="hidden sm:inline shrink-0">
                          {formatDate(record)}
                        </span>
                      </div>
                    </button>

                    {/* Right Action Cluster */}
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleContacted(record)}
                        aria-label={
                          record.contacted
                            ? `Marcar ${record.fullName} como pendiente`
                            : `Marcar ${record.fullName} como escrito`
                        }
                        title={record.contacted ? 'Escrito (tocar para desmarcar)' : 'Marcar como escrito'}
                        className={`min-w-[40px] min-h-[40px] sm:min-h-[38px] sm:px-3 inline-flex items-center justify-center gap-1.5 border font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer disabled:opacity-50 ${
                          record.contacted
                            ? 'border-white/[0.14] text-[#8E8E88] hover:text-[#FFFFFF] hover:border-white/35'
                            : 'border-white/[0.28] text-[#F4F4F0] hover:bg-white hover:text-[#000000]'
                        }`}
                      >
                        <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                        <span className="hidden sm:inline">
                          {record.contacted ? 'Escrito' : 'Marcar'}
                        </span>
                      </button>

                      <a
                        href={buildWhatsappUrl(record)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Escribir por WhatsApp a ${record.fullName}`}
                        title="Abrir WhatsApp"
                        className={`min-w-[40px] min-h-[40px] sm:min-h-[38px] sm:px-3.5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap ${
                          record.contacted
                            ? 'border border-white/20 text-[#D4D4CE] hover:bg-white hover:text-[#000000]'
                            : 'bg-[#FFFFFF] hover:bg-[#E8E8E3] text-[#000000]'
                        }`}
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </a>

                      {/* Desktop inline delete */}
                      <div className="hidden sm:flex items-center">
                        {isConfirmingDelete ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDelete(record.id)}
                              className="min-h-[38px] px-2.5 bg-[#FCA5A5] text-[#000000] font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] cursor-pointer disabled:opacity-50"
                            >
                              Borrar
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[38px] px-2.5 border border-white/25 text-[#F4F4F0] font-mono text-[10.5px] uppercase tracking-[0.08em] cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(record.id)}
                            aria-label={`Eliminar inscripción de ${record.fullName}`}
                            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center border border-white/[0.12] hover:border-[#FCA5A5]/70 text-[#8E8E88] hover:text-[#FCA5A5] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Mobile Expandable Details Drawer */}
                  {isExpanded && (
                    <div className="sm:hidden border-t border-white/[0.08] bg-[#141413] px-3 py-2.5 flex items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5 font-mono text-[10.5px] text-[#A3A39E]">
                        <p className="uppercase tracking-[0.12em] text-[#F4F4F0]/90 truncate">
                          {record.destination}
                        </p>
                        <p className="tabular-nums">{formatDate(record)}</p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleCopyNumber(record)}
                          className="min-h-[38px] px-2.5 inline-flex items-center gap-1.5 border border-white/20 text-[#F4F4F0] font-mono text-[10.5px] uppercase tracking-[0.08em] cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{isCopied ? 'Copiado' : 'Copiar'}</span>
                        </button>

                        {isConfirmingDelete ? (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleDelete(record.id)}
                              className="min-h-[38px] px-2.5 bg-[#FCA5A5] text-[#000000] font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] cursor-pointer disabled:opacity-50"
                            >
                              Borrar
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[38px] px-2 border border-white/25 text-[#F4F4F0] font-mono text-[10.5px] uppercase tracking-[0.08em] cursor-pointer"
                            >
                              No
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmDeleteId(record.id)}
                            aria-label={`Eliminar inscripción de ${record.fullName}`}
                            className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center border border-white/20 hover:border-[#FCA5A5]/70 text-[#A3A39E] hover:text-[#FCA5A5] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
