'use client';

import { useEffect } from 'react';
import { checkAndTriggerDueReminder } from '@/lib/reminders';

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 1. Registro de Service Worker en producción
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      const register = () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      };
      if (document.readyState === 'complete') {
        register();
      } else {
        window.addEventListener('load', register, { once: true });
      }
    }

    // 2. Planificador ligero de recordatorios diarios cuando la app está abierta o se retoma
    void checkAndTriggerDueReminder();
    const intervalId = window.setInterval(() => {
      void checkAndTriggerDueReminder();
    }, 30000);

    const handleResume = () => {
      void checkAndTriggerDueReminder();
    };
    window.addEventListener('focus', handleResume);
    document.addEventListener('visibilitychange', handleResume);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', handleResume);
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, []);

  return null;
}
