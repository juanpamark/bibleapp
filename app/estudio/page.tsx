'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BookOpen,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Circle,
  RotateCcw,
  Trash2,
  Play,
} from 'lucide-react';
import { AVAILABLE_BOOKS } from '@/lib/constants';
import {
  DEVOTIONAL_THEMES,
  BIBLICAL_THEMES,
  STUDY_PLANS,
  StudyPlanItem,
} from '@/lib/study-catalog';
import {
  getPlansProgressMap,
  startReadingPlan,
  togglePlanDay,
  resetReadingPlan,
  leaveReadingPlan,
  getNextPendingDay,
  buildPlanReadingHref,
  PlansProgressMap,
} from '@/lib/reading-plans';
import { ORIGINAL_WORDS } from '@/lib/original-words';
import TopHeader from '@/components/TopHeader';
import GlobalSearchModal from '@/components/GlobalSearchModal';

export default function EstudioPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'tareas' | 'devocionales' | 'biblico' | 'original'>(
    'devocionales'
  );
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [plansProgress, setPlansProgress] = useState<PlansProgressMap>({});
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => {
      const map = getPlansProgressMap();
      setPlansProgress(map);
    };
    refresh();
    // Si el usuario ya tiene al menos un plan iniciado, abrir directamente en «Mis lecturas»
    const initialMap = getPlansProgressMap();
    if (Object.keys(initialMap).length > 0) {
      setActiveTab('tareas');
    }

    window.addEventListener('biblia-plans-change', refresh);
    return () => window.removeEventListener('biblia-plans-change', refresh);
  }, []);

  const devotionalThemes = DEVOTIONAL_THEMES;
  const biblicalThemes = BIBLICAL_THEMES;
  const featuredPlan = STUDY_PLANS[0];

  const filteredChallenges = useMemo(() => {
    return selectedTheme
      ? STUDY_PLANS.filter((c) => c.theme === selectedTheme)
      : STUDY_PLANS;
  }, [selectedTheme]);

  const activePlansList = useMemo(() => {
    return STUDY_PLANS.filter((p) => Boolean(plansProgress[p.id])).sort((a, b) => {
      const ta = new Date(plansProgress[a.id]?.updatedAt || 0).getTime();
      const tb = new Date(plansProgress[b.id]?.updatedAt || 0).getTime();
      return tb - ta;
    });
  }, [plansProgress]);

  const handleStartAndRead = (plan: StudyPlanItem) => {
    const prog = startReadingPlan(plan.id);
    setPlansProgress(getPlansProgressMap());
    const nextDay = getNextPendingDay(plan, prog) || plan.readings[0];
    if (nextDay) {
      router.push(buildPlanReadingHref(plan.id, nextDay));
    } else {
      router.push(plan.route);
    }
  };

  const handleToggleDay = (planId: string, day: number) => {
    togglePlanDay(planId, day);
    setPlansProgress(getPlansProgressMap());
  };

  const handleResetPlan = (planId: string) => {
    resetReadingPlan(planId);
    setPlansProgress(getPlansProgressMap());
  };

  const handleLeavePlan = (planId: string) => {
    leaveReadingPlan(planId);
    setPlansProgress(getPlansProgressMap());
    if (expandedPlanId === planId) {
      setExpandedPlanId(null);
    }
  };

  const renderPlanScheduleList = (plan: StudyPlanItem) => {
    const prog = plansProgress[plan.id];
    const completedSet = new Set(prog?.completedDays || []);

    return (
      <div className="mt-4 pt-4 border-t border-outline-variant/30 space-y-2 max-h-96 overflow-y-auto pr-1">
        {plan.readings.map((r) => {
          const isDone = completedSet.has(r.day);
          return (
            <div
              key={r.day}
              className={`rounded-2xl p-3 border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${
                isDone
                  ? 'bg-surface-container-low/60 border-outline-variant/25'
                  : 'bg-surface-container-low border-outline-variant/40'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => handleToggleDay(plan.id, r.day)}
                  aria-label={
                    isDone
                      ? `Desmarcar día ${r.day} como completado`
                      : `Marcar día ${r.day} como completado`
                  }
                  className="mt-0.5 text-primary hover:scale-105 active:scale-95 transition-transform flex-shrink-0"
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-outline" />
                  )}
                </button>

                <div className="space-y-0.5 min-w-0">
                  <p
                    className={`text-xs sm:text-sm font-semibold leading-snug ${
                      isDone ? 'line-through text-on-surface-variant' : 'text-on-surface'
                    }`}
                  >
                    <span className="tabular-nums text-primary mr-1.5">Día {r.day} ·</span>
                    {r.title}
                  </p>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    {r.focus}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 pl-7 sm:pl-0 flex-shrink-0">
                {r.passages.map((p) => (
                  <Link
                    key={`${r.day}-${p.book}-${p.chapter}`}
                    href={`/lector/${p.book}/${p.chapter}?plan=${encodeURIComponent(
                      plan.id
                    )}&day=${r.day}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-lowest hover:bg-primary hover:text-on-primary border border-outline-variant/40 text-xs font-semibold text-on-surface transition-all active:scale-95"
                  >
                    <span>{p.label}</span>
                    <ChevronRight className="w-3 h-3 opacity-70" />
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <TopHeader title="Estudio" onSearchClick={() => setShowSearchModal(true)} />

      <div className="max-w-screen-md mx-auto px-4 sm:px-6 pt-3 sm:pt-6 space-y-6 pb-24">
        <section className="space-y-4">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface tracking-tight">
            Planes y Estudio
          </h1>

          {/* Selector de sub-pestañas */}
          <div className="flex w-full sm:w-auto sm:inline-flex items-center p-1 rounded-full bg-surface-container text-[11px] sm:text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('tareas')}
              className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded-full whitespace-nowrap transition-all text-center tabular-nums ${
                activeTab === 'tareas'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Mis lecturas{activePlansList.length > 0 ? ` (${activePlansList.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('devocionales')}
              className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded-full whitespace-nowrap transition-all text-center ${
                activeTab === 'devocionales'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Planes
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('biblico')}
              className={`flex-1 sm:flex-none px-2 sm:px-4 py-2 rounded-full whitespace-nowrap transition-all text-center ${
                activeTab === 'biblico'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Por libro
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('original')}
              className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2 sm:px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                activeTab === 'original'
                  ? 'bg-surface-container-lowest text-on-surface shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: 'var(--color-study-dot)' }}
              />
              <span>Original</span>
            </button>
          </div>
        </section>

        {/* Sub-pestaña 1: Mis lecturas (Interactivo con progreso diario real) */}
        {activeTab === 'tareas' && (
          <div className="space-y-4 animate-fade-in">
            {activePlansList.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-warm space-y-4">
                <div className="w-14 h-14 rounded-full bg-surface-container text-primary flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-1.5 max-w-sm mx-auto">
                  <h2 className="font-serif text-lg font-bold text-on-surface">
                    Aún no tienes planes activos
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    Inicia cualquiera de los planes de lectura para llevar aquí tu avance día por día y retomar exactamente donde quedaste.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('devocionales')}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-tertiary text-on-primary text-xs font-semibold active:scale-95 transition-all"
                >
                  <span>Explorar planes</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                {activePlansList.map((plan) => {
                  const prog = plansProgress[plan.id]!;
                  const doneCount = prog.completedDays.length;
                  const percent = Math.min(100, Math.round((doneCount / plan.days) * 100));
                  const nextDay = getNextPendingDay(plan, prog);
                  const isExpanded = expandedPlanId === plan.id;

                  return (
                    <article
                      key={plan.id}
                      className="rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-warm p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 min-w-0">
                          <h2 className="font-serif text-lg sm:text-xl font-bold text-on-surface leading-snug">
                            {plan.title}
                          </h2>
                          <p className="text-xs text-on-surface-variant leading-relaxed">
                            {plan.subtitle}
                          </p>
                        </div>

                        <span className="px-3 py-1 rounded-full bg-surface-container text-xs font-bold text-primary tabular-nums flex-shrink-0">
                          {percent}%
                        </span>
                      </div>

                      {/* Barra de progreso */}
                      <div className="space-y-1.5">
                        <div className="h-2 w-full rounded-full bg-surface-container overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-300"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-on-surface-variant tabular-nums">
                          <span>
                            {doneCount} de {plan.days} días completados
                          </span>
                          <span>{nextDay ? `Siguiente: Día ${nextDay.day}` : 'Plan completado'}</span>
                        </div>
                      </div>

                      {/* Lectura pendiente de hoy */}
                      {nextDay ? (
                        <div className="rounded-2xl bg-surface-container-low p-3.5 border border-outline-variant/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-0.5 min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-on-surface">
                              <span className="text-primary tabular-nums">Día {nextDay.day}:</span>{' '}
                              {nextDay.title}
                            </p>
                            <p className="text-xs text-on-surface-variant leading-relaxed">
                              {nextDay.focus}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => handleToggleDay(plan.id, nextDay.day)}
                              className="px-3.5 py-2 rounded-full bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/40 text-xs font-semibold text-on-surface active:scale-95 transition-all"
                            >
                              Marcar leído
                            </button>
                            <Link
                              href={buildPlanReadingHref(plan.id, nextDay)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-tertiary text-on-primary text-xs font-semibold shadow-xs active:scale-95 transition-all"
                            >
                              <span>Leer hoy</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-3.5 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                            <span className="text-xs sm:text-sm font-semibold">
                              Completaste todos los días de este plan.
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleResetPlan(plan.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline flex-shrink-0"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Repetir</span>
                          </button>
                        </div>
                      )}

                      {/* Acciones de plan y lista completa de días */}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedPlanId((cur) => (cur === plan.id ? null : plan.id))
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline tabular-nums"
                        >
                          <span>
                            {isExpanded ? 'Ocultar calendario' : `Ver los ${plan.days} días`}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleLeavePlan(plan.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-on-surface-variant hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Quitar plan</span>
                        </button>
                      </div>

                      {isExpanded && renderPlanScheduleList(plan)}
                    </article>
                  );
                })}

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => setActiveTab('devocionales')}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold active:scale-95 transition-all"
                  >
                    <span>Explorar más planes de lectura</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Sub-pestaña 2: Catálogo de Planes */}
        {activeTab === 'devocionales' && (
          <div className="space-y-7 animate-fade-in">
            {featuredPlan && (
              <div className="rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-warm p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface tracking-tight leading-tight">
                    {featuredPlan.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-lg">
                    {featuredPlan.subtitle}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between gap-3 border-t border-outline-variant/25">
                  <span className="text-xs font-medium text-on-surface-variant tabular-nums">
                    {featuredPlan.days} días · TDO
                  </span>
                  <button
                    type="button"
                    onClick={() => handleStartAndRead(featuredPlan)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-primary hover:bg-tertiary text-on-primary text-xs font-semibold active:scale-95 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {plansProgress[featuredPlan.id] ? 'Continuar plan' : 'Comenzar plan'}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Todos los planes interactivos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-on-surface">
                  Planes disponibles
                </h3>
                {selectedTheme && (
                  <button
                    type="button"
                    onClick={() => setSelectedTheme(null)}
                    className="text-xs text-primary font-semibold hover:underline"
                  >
                    Ver todos
                  </button>
                )}
              </div>

              <div className="space-y-2.5">
                {filteredChallenges.map((c) => {
                  const prog = plansProgress[c.id];
                  const doneCount = prog?.completedDays.length || 0;
                  const pct = prog ? Math.min(100, Math.round((doneCount / c.days) * 100)) : 0;
                  const isExpanded = expandedPlanId === c.id;

                  return (
                    <div
                      key={c.id}
                      className="bg-surface-container-lowest border border-outline-variant/40 rounded-2xl p-4 shadow-warm transition-all"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedPlanId((cur) => (cur === c.id ? null : c.id))}
                          className="flex items-center gap-3.5 min-w-0 text-left flex-1"
                        >
                          <div className="w-11 h-11 rounded-2xl bg-surface-container text-primary flex items-center justify-center font-serif font-bold text-xs tabular-nums flex-shrink-0">
                            {c.days}d
                          </div>
                          <div className="space-y-0.5 min-w-0">
                            <h4 className="font-serif text-sm sm:text-base font-bold text-on-surface truncate">
                              {c.title}
                            </h4>
                            <p className="text-[11px] text-on-surface-variant line-clamp-1">
                              {prog
                                ? `En progreso · ${doneCount}/${c.days} días (${pct}%)`
                                : c.subtitle}
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartAndRead(c)}
                          className="px-3.5 py-2 rounded-full bg-primary/12 hover:bg-primary hover:text-on-primary text-primary text-xs font-semibold active:scale-95 transition-all flex-shrink-0"
                        >
                          {prog ? 'Seguir' : 'Iniciar'}
                        </button>
                      </div>

                      {isExpanded && renderPlanScheduleList(c)}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Temas sobrios */}
            <div className="space-y-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-on-surface">
                  Explorar por tema
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Filtra planes según lo que estés viviendo hoy.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {devotionalThemes.map((t) => {
                  const isSelected = selectedTheme === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setSelectedTheme(isSelected ? null : t.name)}
                      className={`py-3 px-4 rounded-2xl border text-left transition-all active:scale-95 flex items-center justify-between ${
                        isSelected
                          ? 'bg-primary text-on-primary border-primary font-semibold shadow-xs'
                          : 'bg-surface-container-lowest border-outline-variant/40 text-on-surface hover:border-primary/40 font-medium'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs tracking-wide">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: isSelected ? '#ffffff' : t.dot }}
                        />
                        <span>{t.name}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Sub-pestaña 3: Por libro (Contexto y lectura) */}
        {activeTab === 'biblico' && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-on-surface">
                Estudio por libro
              </h2>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Comienza por el contexto histórico de cada libro antes de leer sus capítulos.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {biblicalThemes.map((b) => (
                <Link
                  key={b.code + b.name}
                  href={`/lector/${b.code}/${b.chapter}`}
                  className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-warm hover:border-primary/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base font-bold text-on-surface group-hover:text-primary transition-colors">
                      {b.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{b.desc}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-outline-variant/25 flex items-center justify-between text-xs text-primary font-semibold">
                    <span>
                      {b.chapter === 0 ? 'Ver contexto del libro' : `Ir al capítulo ${b.chapter}`}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="p-5 rounded-3xl bg-surface-container-low space-y-3">
              <div className="flex items-center gap-2 text-on-surface">
                <BookOpen className="w-4 h-4 text-primary" />
                <h3 className="font-serif text-sm font-bold">Libros ya disponibles</h3>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Cada libro incluye su contexto introductorio (capítulo 0) y texto completo traducido con notas de estudio:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {AVAILABLE_BOOKS.map((book) => (
                  <Link
                    key={book.code}
                    href={`/lector/${book.code}/0`}
                    className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-xs font-semibold text-on-surface border border-outline-variant/40 hover:border-primary hover:text-primary transition-colors tabular-nums"
                  >
                    {book.name} ({book.chapters})
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sub-pestaña 4: Palabras del Original (Griego Koiné -> TDO) */}
        {activeTab === 'original' && (
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                Palabras del Original
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Doce términos esenciales del griego bíblico. Toca cualquier pasaje para abrir el versículo y leer su nota del original al instante.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ORIGINAL_WORDS.map((word) => (
                <article
                  key={word.id}
                  className="p-5 rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-warm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <h3 className="font-serif text-xl font-bold text-primary tracking-tight">
                          {word.greek}
                        </h3>
                        <span className="text-xs italic text-on-surface-variant">
                          {word.translit}
                        </span>
                      </div>
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: 'var(--color-study-dot)',
                          boxShadow: '0 0 0 3px var(--color-study-dot-ring)',
                        }}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="text-xs font-semibold text-on-surface">{word.spanish}</p>

                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {word.summary}
                    </p>

                    <div className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/25">
                      <p className="text-[11px] sm:text-xs text-on-surface/85 leading-relaxed">
                        {word.nuance}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/25 flex flex-wrap gap-1.5">
                    {word.refs.map((ref) => (
                      <Link
                        key={`${word.id}-${ref.book}-${ref.chapter}-${ref.verse}`}
                        href={`/lector/${ref.book}/${ref.chapter}?verse=${ref.verse}&note=1`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container hover:bg-primary hover:text-on-primary text-xs font-semibold text-on-surface transition-all active:scale-95"
                      >
                        <span>{ref.label}</span>
                        <ChevronRight className="w-3 h-3 opacity-75" />
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <GlobalSearchModal isOpen={showSearchModal} onClose={() => setShowSearchModal(false)} />
    </div>
  );
}
