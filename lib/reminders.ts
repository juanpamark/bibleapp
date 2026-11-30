import { APP_PUBLIC_URL } from './share';
import { getDevotionalDateStr } from './storage';

export type ReminderMode = 'reading' | 'prayer' | 'both';

export interface ReminderSettings {
  enabled: boolean;
  time: string; // HH:MM (24h)
  mode: ReminderMode;
  lastFiredDate: string | null;
}

export const REMINDER_STORAGE_KEY = 'biblia_daily_reminder_v1';

const DEFAULT_REMINDER: ReminderSettings = {
  enabled: false,
  time: '07:30',
  mode: 'both',
  lastFiredDate: null,
};

export function getReminderSettings(): ReminderSettings {
  if (typeof window === 'undefined') return DEFAULT_REMINDER;
  try {
    const raw = localStorage.getItem(REMINDER_STORAGE_KEY);
    if (!raw) return DEFAULT_REMINDER;
    const parsed = JSON.parse(raw) as Partial<ReminderSettings>;
    const validTime =
      typeof parsed.time === 'string' && /^\d{2}:\d{2}$/.test(parsed.time)
        ? parsed.time
        : DEFAULT_REMINDER.time;
    const validMode: ReminderMode =
      parsed.mode === 'reading' || parsed.mode === 'prayer' || parsed.mode === 'both'
        ? parsed.mode
        : 'both';
    return {
      enabled: Boolean(parsed.enabled),
      time: validTime,
      mode: validMode,
      lastFiredDate: typeof parsed.lastFiredDate === 'string' ? parsed.lastFiredDate : null,
    };
  } catch {
    return DEFAULT_REMINDER;
  }
}

export function saveReminderSettings(next: ReminderSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(REMINDER_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('biblia-reminder-change'));
  } catch {}
}

export function getNotificationPermissionState(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestReminderPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') return 'granted';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

function getReminderCopy(mode: ReminderMode, isTest = false): {
  title: string;
  body: string;
  targetUrl: string;
} {
  if (isTest) {
    return {
      title: 'Biblia · TDO — Recordatorio activo',
      body: 'Así recibirás tu aviso diario de lectura y oración en este dispositivo.',
      targetUrl: '/',
    };
  }
  if (mode === 'prayer') {
    return {
      title: 'Tus 10 minutos con Dios · Biblia TDO',
      body: 'Haz una pausa breve hoy para tu espacio guiado de oración diaria.',
      targetUrl: '/',
    };
  }
  if (mode === 'reading') {
    return {
      title: 'Tu lectura de hoy · Biblia TDO',
      body: 'Abre el versículo del día o continúa tu capítulo para sostener tu racha.',
      targetUrl: '/estudio',
    };
  }
  return {
    title: 'Palabra y oración de hoy · Biblia TDO',
    body: 'Dedica unos minutos a tu lectura diaria y a tu espacio de oración.',
    targetUrl: '/',
  };
}

export async function fireReminderNotification(
  mode: ReminderMode,
  isTest = false
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const { title, body, targetUrl } = getReminderCopy(mode, isTest);

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body,
          icon: '/icon-192.png',
          badge: '/icon-192.png',
          tag: isTest ? 'biblia-reminder-test' : 'biblia-daily-reminder',
          data: { url: targetUrl },
        });
        return true;
      }
    }
  } catch {}

  try {
    const n = new Notification(title, {
      body,
      icon: '/icon-192.png',
      tag: isTest ? 'biblia-reminder-test' : 'biblia-daily-reminder',
    });
    n.onclick = () => {
      window.focus();
      n.close();
    };
    return true;
  } catch {
    return false;
  }
}

export async function checkAndTriggerDueReminder(): Promise<void> {
  if (typeof window === 'undefined') return;
  const settings = getReminderSettings();
  if (!settings.enabled) return;
  if (getNotificationPermissionState() !== 'granted') return;

  const now = new Date();
  const todayStr = getDevotionalDateStr(now);
  if (settings.lastFiredDate === todayStr) return;

  const [targetH, targetM] = settings.time.split(':').map((v) => parseInt(v, 10));
  if (!Number.isFinite(targetH) || !Number.isFinite(targetM)) return;

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const targetMinutes = targetH * 60 + targetM;

  // Dispara si ya llegó la hora elegida hoy (dentro de una ventana razonable de 4 horas)
  if (nowMinutes >= targetMinutes && nowMinutes <= targetMinutes + 240) {
    const ok = await fireReminderNotification(settings.mode, false);
    if (ok) {
      saveReminderSettings({
        ...settings,
        lastFiredDate: todayStr,
      });
    }
  }
}

/**
 * Descarga un recordatorio diario recurrente (.ics) compatible con Calendario de iPhone (iOS),
 * Google Calendar (Android) y escritorio, garantizando alerta puntual a nivel de sistema operativo
 * incluso sin conexión o con el navegador cerrado.
 */
export function downloadDailyReminderIcs(time: string, mode: ReminderMode): void {
  if (typeof window === 'undefined') return;
  const [hh, mm] = (time || '07:30').split(':').map((n) => parseInt(n, 10));
  const safeH = Number.isFinite(hh) ? Math.max(0, Math.min(23, hh)) : 7;
  const safeM = Number.isFinite(mm) ? Math.max(0, Math.min(59, mm)) : 30;

  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), safeH, safeM, 0);
  if (start.getTime() < now.getTime()) {
    start.setDate(start.getDate() + 1);
  }
  const end = new Date(start.getTime() + 15 * 60 * 1000);

  const pad = (n: number) => String(n).padStart(2, '0');
  const formatLocalIcsDate = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
      d.getMinutes()
    )}00`;
  const formatUtcStamp = (d: Date) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
      d.getUTCHours()
    )}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

  const summary =
    mode === 'prayer'
      ? 'Biblia · TDO — 10 min de oración'
      : mode === 'reading'
      ? 'Biblia · TDO — Lectura diaria'
      : 'Biblia · TDO — Lectura y oración diaria';

  const description = `Abre tu lectura y oración del día en Biblia · TDO: ${APP_PUBLIC_URL}`;

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Biblia TDO//Recordatorio Diario//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:biblia-tdo-daily-${mode}@biblia-tdo.vercel.app`,
    `DTSTAMP:${formatUtcStamp(now)}`,
    `DTSTART:${formatLocalIcsDate(start)}`,
    `DTEND:${formatLocalIcsDate(end)}`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `URL:${APP_PUBLIC_URL}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT0M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${summary}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'recordatorio-biblia-tdo.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
