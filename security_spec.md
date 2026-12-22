# Security Spec — KBANA Expeditions Firestore

## 1. Data Invariants
- `inscripciones/{inscripcionId}` contiene PII (`fullName`, `whatsapp`, `waDigits`). Solo administradores verificados (`email_verified == true` con correo `kbanaexpeditionsweb@gmail.com` o UID presente en `/admins/{uid}`) pueden leer (`get`, `list`), actualizar (`contacted`) o eliminar registros.
- Cualquier visitante puede **crear** una inscripción válida, únicamente con el esquema exacto (`hasAll` + `hasOnly`), `contacted == false`, `createdAt == request.time`, destino dentro del enum permitido y límites estrictos de longitud y formato.
- Ningún cliente puede modificar `createdAt`, `fullName`, `whatsapp`, `waDigits` ni `destination` en una actualización existente. Solo el administrador puede alternar `contacted`.
- `/admins/{userId}` no admite escrituras desde clientes. Un usuario autenticado solo puede leer su propio documento marcador.
- Catch-all final/inicial: cualquier otra ruta está denegada (`allow read, write: if false`).

## 2. Dirty Dozen Payloads (todos deben recibir `PERMISSION_DENIED`)
1. `GET /inscripciones/{id}` sin autenticación.
2. `LIST /inscripciones` sin autenticación.
3. `GET /inscripciones/{id}` como usuario Google no-admin.
4. `LIST /inscripciones` como usuario con `email == 'kbanaexpeditionsweb@gmail.com'` pero `email_verified == false` (Email Spoofing).
5. `CREATE /inscripciones/{id}` con campo fantasma `isAdmin: true` (Shadow Field).
6. `CREATE /inscripciones/{id}` con `contacted: true` al crear.
7. `CREATE /inscripciones/{id}` con `createdAt` falso enviado por cliente distinto de `request.time`.
8. `CREATE /inscripciones/{id}` con `fullName` de 500 caracteres (exceeds `maxLength: 120`).
9. `CREATE /inscripciones/{id}` con `destination: 'Antártida'` (fuera del enum permitido).
10. `CREATE /inscripciones/invalid$id%with%junk` (ID poisoning).
11. `UPDATE /inscripciones/{id}` como admin intentando alterar `createdAt` o `whatsapp` (fuera de `affectedKeys().hasOnly(['contacted'])`).
12. `UPDATE /inscripciones/{id}` como admin con `contacted: 'si'` (Value Poisoning — tipo string en lugar de boolean).
13. `WRITE /admins/{uid}` desde cualquier cliente autenticado (Self-Assigned Role).
