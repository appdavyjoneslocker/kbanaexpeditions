import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, testConnection } from './firebase';

export const INSCRIPCIONES_COLLECTION = 'inscripciones';

// Validation constants synced verbatim with firebase-blueprint.json
export const INSCRIPCION_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  whatsappMin: 7,
  whatsappMax: 32,
  waDigitsMin: 7,
  waDigitsMax: 18,
} as const;

export const INSCRIPCION_PATTERNS = {
  whatsapp: /^\+?[0-9\s\-()]{7,30}$/,
  waDigits: /^[0-9]{7,18}$/,
} as const;

export const ALLOWED_DESTINATIONS = [
  'Mar Rojo',
  'Raja Ampat',
  'Puedo ir a los dos',
] as const;

export type DestinationValue = (typeof ALLOWED_DESTINATIONS)[number];

export interface InscripcionRecord {
  id: string;
  fullName: string;
  whatsapp: string;
  waDigits: string;
  destination: DestinationValue;
  contacted: boolean;
  createdAt: Timestamp | null;
}

export interface CreateInscripcionInput {
  fullName: string;
  whatsapp: string;
  destination: DestinationValue;
}

export function sanitizeWhatsappForStorage(raw: string): {
  whatsapp: string;
  waDigits: string;
} {
  const digits = raw.replace(/[^\d]/g, '').slice(0, INSCRIPCION_LIMITS.waDigitsMax);
  const cleanedCharacters = raw
    .replace(/[^\d+\s\-()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const normalized = cleanedCharacters.startsWith('+')
    ? `+${cleanedCharacters.slice(1).replace(/\+/g, '')}`
    : `+${cleanedCharacters.replace(/\+/g, '')}`;

  const whatsapp =
    normalized.length >= INSCRIPCION_LIMITS.whatsappMin &&
    normalized.length <= INSCRIPCION_LIMITS.whatsappMax &&
    INSCRIPCION_PATTERNS.whatsapp.test(normalized)
      ? normalized
      : `+${digits}`;

  return {
    whatsapp,
    waDigits: digits,
  };
}

export async function createInscripcion(
  input: CreateInscripcionInput
): Promise<string> {
  void testConnection();

  const fullName = input.fullName.trim().slice(0, INSCRIPCION_LIMITS.fullNameMax);
  const { whatsapp, waDigits } = sanitizeWhatsappForStorage(input.whatsapp);
  const destination: DestinationValue = ALLOWED_DESTINATIONS.includes(
    input.destination
  )
    ? input.destination
    : 'Mar Rojo';

  if (fullName.length < INSCRIPCION_LIMITS.fullNameMin) {
    throw new Error('Ingresá tu nombre completo.');
  }

  if (
    whatsapp.length < INSCRIPCION_LIMITS.whatsappMin ||
    whatsapp.length > INSCRIPCION_LIMITS.whatsappMax ||
    !INSCRIPCION_PATTERNS.whatsapp.test(whatsapp) ||
    waDigits.length < INSCRIPCION_LIMITS.waDigitsMin ||
    waDigits.length > INSCRIPCION_LIMITS.waDigitsMax ||
    !INSCRIPCION_PATTERNS.waDigits.test(waDigits)
  ) {
    throw new Error('Ingresá un número de WhatsApp válido.');
  }

  try {
    const docRef = await addDoc(collection(db, INSCRIPCIONES_COLLECTION), {
      fullName,
      whatsapp,
      waDigits,
      destination,
      contacted: false,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, INSCRIPCIONES_COLLECTION);
  }
}

export async function listInscripciones(
  maxItems = 250
): Promise<InscripcionRecord[]> {
  try {
    const q = query(
      collection(db, INSCRIPCIONES_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(maxItems)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        fullName: typeof data.fullName === 'string' ? data.fullName : '',
        whatsapp: typeof data.whatsapp === 'string' ? data.whatsapp : '',
        waDigits: typeof data.waDigits === 'string' ? data.waDigits : '',
        destination: ALLOWED_DESTINATIONS.includes(data.destination)
          ? (data.destination as DestinationValue)
          : 'Mar Rojo',
        contacted: Boolean(data.contacted),
        createdAt: data.createdAt ?? null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INSCRIPCIONES_COLLECTION);
  }
}

export async function toggleInscripcionContacted(
  id: string,
  contacted: boolean
): Promise<void> {
  const path = `${INSCRIPCIONES_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, INSCRIPCIONES_COLLECTION, id), { contacted });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInscripcion(id: string): Promise<void> {
  const path = `${INSCRIPCIONES_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, INSCRIPCIONES_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
