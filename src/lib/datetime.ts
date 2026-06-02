// El backend usa java.time.LocalDateTime y Jackson NO acepta el sufijo "Z" ni
// milisegundos. Por eso mandamos ISO LOCAL sin zona: "2026-05-31T12:00:00".
// (Mismo helper que el móvil — ver memoria backend-contract.)
export function toBackendDateTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const datePart = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const timePart = `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${datePart}T${timePart}`;
}

// Convierte un valor <input type="date"> (YYYY-MM-DD) al datetime local que pide
// el backend, fijando las 12:00 para evitar saltos de día por zona horaria.
export function dateInputToBackend(value: string): string | null {
  if (!value) return null;
  return `${value}T12:00:00`;
}

// Del datetime del backend (o ISO) al value que entiende <input type="date">.
export function backendToDateInput(value: string | null): string {
  if (!value) return "";
  return value.slice(0, 10);
}
