/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  CompromisoIllustration,
  EscoltaIllustration,
  MediosTecnologicosIllustration,
  MisionIllustration,
  ShieldEmblem,
  SupervisorIllustration,
  SvgDefs,
  VigilanteIllustration,
  VisionIllustration,
} from './components/Illustrations';
import {
  ANNOUNCEMENTS,
  CAMPUSES,
  COURSES,
  CourseId,
  MARQUEE_ITEMS,
  WHATSAPP_MAIN,
  buildWhatsAppUrl,
} from './data/siteData';

const COURSE_ILLUSTRATIONS: Record<CourseId, () => React.JSX.Element> = {
  vigilante: VigilanteIllustration,
  escolta: EscoltaIllustration,
  supervisor: SupervisorIllustration,
  'medios-tecnologicos': MediosTecnologicosIllustration,
};

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSES[0].title);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.rv');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('on'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const enrollmentUrl = buildWhatsAppUrl(
    WHATSAPP_MAIN,
    `Hola, quiero información del curso de ${selectedCourse}`
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <SvgDefs />

      {/* Top Navigation Bar (3-zone contract) */}
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#"
            className="font-display text-2xl font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            ISI Valledupar
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-[15px] font-semibold"
          >
            <a
              href="#nosotros"
              className="text-[var(--ink-muted)] hover:text-[var(--link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Nosotros
            </a>
            <a
              href="#cursos"
              className="text-[var(--ink-muted)] hover:text-[var(--link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cursos
            </a>
            <a
              href="#sedes"
              className="text-[var(--ink-muted)] hover:text-[var(--link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Sedes
            </a>
            <a
              href="#inscripcion"
              className="text-[var(--ink-muted)] hover:text-[var(--link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Inscripción
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={buildWhatsAppUrl(
                WHATSAPP_MAIN,
                'Hola, quiero información sobre los cursos de ISI'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-sm bg-[var(--wa)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--wa-hover)] whitespace-nowrap shrink-0"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute -right-[10%] -top-[30%] h-[58vmax] w-[58vmax] rounded-full"
        />
        <div className="relative mx-auto flex max-w-[1120px] flex-col-reverse items-center gap-12 px-6 md:flex-row md:gap-16">
          <div className="flex-1 min-w-0">
            <div aria-hidden="true" className="mb-6 h-1.5 w-16 bg-[var(--blue)]" />
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] font-bold tracking-tight text-[var(--ink)]">
              Forme su carrera en seguridad privada
            </h1>
            <p className="mt-5 max-w-[50ch] text-lg leading-relaxed text-[var(--ink-muted)]">
              Formación teórica y práctica en Valledupar para vigilantes,
              escoltas, supervisores y operadores de medios tecnológicos.
              Prepárese para el mundo laboral con instructores y práctica real.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  WHATSAPP_MAIN,
                  'Hola, quiero información sobre los cursos de ISI'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-[var(--wa)] px-7 py-3.5 text-base font-semibold tracking-wide text-white transition-colors hover:bg-[var(--wa-hover)] whitespace-nowrap shrink-0"
              >
                Escribir por WhatsApp
              </a>
              <a
                href="#cursos"
                className="inline-flex items-center justify-center rounded-sm border-2 border-[var(--link)] bg-transparent px-7 py-3 text-base font-semibold tracking-wide text-[var(--link)] transition-colors hover:bg-[var(--soft)] whitespace-nowrap shrink-0"
              >
                Ver cursos
              </a>
            </div>
          </div>

          <div className="relative w-full max-w-[470px] flex-1">
            <div className="pic-frame overflow-hidden rounded-sm">
              <VigilanteIllustration />
            </div>
            {!logoError ? (
              <img
                src="./assets/logo-isi.jpg"
                alt="Logotipo de ISI Valledupar"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="absolute -bottom-5 right-0 md:-right-3 w-[28%] max-w-[130px] rounded-sm border border-[var(--line)] bg-white p-2 shadow-sm"
              />
            ) : (
              <div className="absolute -bottom-5 right-0 md:-right-3 flex h-20 w-24 items-center justify-center rounded-sm border border-[var(--line)] bg-white font-display text-2xl font-bold text-[#0b1f5c] shadow-sm">
                ISI
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Scrolling Marquee */}
      <div
        aria-label="Anuncios destacados"
        className="overflow-hidden border-b border-[var(--line)] bg-[var(--bg)] py-3 font-display text-lg font-semibold tracking-wider text-[var(--link)] whitespace-nowrap"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-8">
              {item}
            </span>
          ))}
        </div>
      </div>

      <main>
        {/* Anuncios */}
        <section id="anuncios" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="rv text-[clamp(2rem,4.5vw,3.1rem)] font-bold text-[var(--ink)]">
              Anuncios
            </h2>
            <p className="rv mt-3 mb-10 max-w-[58ch] text-[var(--ink-muted)]">
              Lo que debe saber antes de inscribirse.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {ANNOUNCEMENTS.map((ann) => (
                <article
                  key={ann.title}
                  className="rv rounded-sm border border-[var(--line)] bg-[var(--bg)] p-6"
                >
                  <div className="mb-3 h-1 w-10 bg-[var(--blue)]" aria-hidden="true" />
                  <h3 className="text-[1.65rem] font-bold text-[var(--ink)]">
                    {ann.title}
                  </h3>
                  <p className="mt-2 text-[var(--ink-muted)]">{ann.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Nosotros */}
        <section id="nosotros" className="bg-[var(--soft)] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <div className="rv mb-20 grid items-center gap-12 md:grid-cols-2 md:gap-16">
              <div className="pic-frame aspect-square w-full overflow-hidden rounded-sm">
                <ShieldEmblem />
              </div>
              <div>
                <h2 className="text-[clamp(2rem,4.5vw,3.1rem)] font-bold text-[var(--ink)]">
                  Quiénes somos
                </h2>
                <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-[var(--ink-muted)]">
                  ISI Valledupar forma profesionales de la seguridad privada con
                  programas pensados para entrar a trabajar con confianza,
                  criterio y disciplina. Enseñamos con teoría, práctica y un
                  trato cercano con cada estudiante.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    WHATSAPP_MAIN,
                    'Hola, quiero conocer más de ISI'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center rounded-sm bg-[var(--wa)] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[var(--wa-hover)] whitespace-nowrap shrink-0"
                >
                  Conózcanos por WhatsApp
                </a>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <article className="rv border-t-[3px] border-[var(--blue)] pt-5">
                <div className="pic-frame mb-6 overflow-hidden rounded-sm">
                  <MisionIllustration />
                </div>
                <h3 className="text-[1.7rem] font-bold text-[var(--ink)]">Misión</h3>
                <p className="mt-2 text-[var(--ink-muted)]">
                  Formar personal de seguridad privada competente, ético y bien
                  entrenado, con enseñanza teórica y práctica que responda a las
                  exigencias del sector.
                </p>
              </article>

              <article className="rv border-t-[3px] border-[var(--blue)] pt-5">
                <div className="pic-frame mb-6 overflow-hidden rounded-sm">
                  <VisionIllustration />
                </div>
                <h3 className="text-[1.7rem] font-bold text-[var(--ink)]">Visión</h3>
                <p className="mt-2 text-[var(--ink-muted)]">
                  Ser la academia de referencia en seguridad privada en el Cesar y
                  la región Caribe, reconocida por la calidad de sus egresados.
                </p>
              </article>

              <article className="rv border-t-[3px] border-[var(--blue)] pt-5">
                <div className="pic-frame mb-6 overflow-hidden rounded-sm">
                  <CompromisoIllustration />
                </div>
                <h3 className="text-[1.7rem] font-bold text-[var(--ink)]">
                  Compromiso
                </h3>
                <p className="mt-2 text-[var(--ink-muted)]">
                  Acompañar a cada estudiante desde la inscripción hasta su
                  graduación, con trato claro, instructores comprometidos y
                  respeto por su tiempo.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Cursos */}
        <section id="cursos" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="rv text-[clamp(2rem,4.5vw,3.1rem)] font-bold text-[var(--ink)]">
              Cursos y capacitaciones
            </h2>
            <p className="rv mt-3 mb-10 max-w-[58ch] text-[var(--ink-muted)]">
              Cuatro programas para distintos perfiles. Cada uno se consulta y
              se reserva directamente por WhatsApp.
            </p>

            <div>
              {COURSES.map((course, idx) => {
                const Illustration = COURSE_ILLUSTRATIONS[course.id];
                const isReversed = idx % 2 === 1;
                return (
                  <article
                    key={course.id}
                    className="rv grid items-center gap-8 border-t border-[var(--line)] py-11 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-12"
                  >
                    <div
                      className={`pic-frame overflow-hidden rounded-sm ${
                        isReversed ? 'md:order-2' : ''
                      }`}
                    >
                      <Illustration />
                    </div>
                    <div>
                      <p className="text-sm font-semibold tabular-nums text-[var(--link)]">
                        {course.number}. Programa de formación
                      </p>
                      <h3 className="mt-1 text-[2rem] font-bold text-[var(--ink)]">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-[var(--ink-muted)]">
                        {course.summary}
                      </p>
                      <ul className="my-5 space-y-2">
                        {course.topics.map((topic) => (
                          <li
                            key={topic}
                            className="relative pl-6 text-[var(--ink)]"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute left-0 top-[0.72em] h-[3px] w-3 bg-[var(--blue)]"
                            />
                            {topic}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={buildWhatsAppUrl(
                          WHATSAPP_MAIN,
                          course.whatsappMessage
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-sm bg-[var(--wa)] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[var(--wa-hover)] whitespace-nowrap shrink-0"
                      >
                        {course.ctaLabel}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="rv mt-6 border-t border-[var(--line)] pt-6 text-[var(--ink-muted)]">
              ¿Necesita reentrenamiento o actualización?{' '}
              <a
                href={buildWhatsAppUrl(
                  WHATSAPP_MAIN,
                  'Hola, quiero información sobre reentrenamiento'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--link)] underline underline-offset-4 hover:opacity-80"
              >
                Consúltenos por WhatsApp
              </a>
              .
            </p>
          </div>
        </section>

        {/* Statement Band */}
        <div className="relative grid min-h-[280px] h-[48vh] max-h-[460px] place-items-center overflow-hidden border-y border-[var(--line)] bg-[var(--bg)] px-6 text-center">
          <div aria-hidden="true" className="band-stripes absolute inset-0" />
          <p className="relative max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4rem)] font-bold leading-[1.05] text-[var(--ink)]">
            Aprenda haciendo. Trabaje con confianza.
          </p>
        </div>

        {/* Sedes */}
        <section id="sedes" className="bg-[var(--soft)] py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="rv text-[clamp(2rem,4.5vw,3.1rem)] font-bold text-[var(--ink)]">
              Nuestras sedes
            </h2>
            <p className="rv mt-3 mb-10 max-w-[62ch] text-[var(--ink-muted)]">
              Visítenos en Valledupar o consulte otras sedes de ISI en el país.
              Las sedes fuera de Valledupar se tomaron de directorios públicos:
              confirme datos y cursos escribiéndonos antes de viajar.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {CAMPUSES.map((campus) => (
                <article
                  key={campus.city}
                  className={`rv flex flex-col justify-between rounded-sm bg-[var(--bg)] p-6 ${
                    campus.isCurrent
                      ? 'border-2 border-[var(--blue)]'
                      : 'border border-[var(--line)]'
                  }`}
                >
                  <div>
                    {campus.label ? (
                      <p className="mb-1 text-xs font-semibold text-[var(--link)]">
                        {campus.label}
                      </p>
                    ) : null}
                    <h3 className="text-[1.65rem] font-bold text-[var(--ink)]">
                      {campus.city}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {campus.address}
                      {campus.phones ? (
                        <>
                          <br />
                          <span className="tabular-nums">{campus.phones}</span>
                        </>
                      ) : null}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                    <a
                      href={campus.primaryLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--link)] underline underline-offset-4 hover:opacity-80"
                    >
                      {campus.primaryLinkLabel}
                    </a>
                    <a
                      href={campus.secondaryLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--link)] underline underline-offset-4 hover:opacity-80"
                    >
                      {campus.secondaryLinkLabel}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Inscripción */}
        <section id="inscripcion" className="py-16 md:py-24">
          <div className="mx-auto max-w-[1120px] px-6">
            <h2 className="rv text-[clamp(2rem,4.5vw,3.1rem)] font-bold text-[var(--ink)]">
              Inicie su inscripción
            </h2>
            <p className="rv mt-3 mb-8 max-w-[58ch] text-[var(--ink-muted)]">
              Elija el curso y escríbanos. Respondemos por WhatsApp.
            </p>

            <div className="rv max-w-xl space-y-6">
              <div>
                <label
                  htmlFor="curso-select"
                  className="block text-sm font-semibold text-[var(--ink)]"
                >
                  Curso de interés
                </label>
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <select
                    id="curso-select"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="h-12 flex-1 rounded-sm border border-[var(--link)] bg-[var(--bg)] px-3 text-base text-[var(--ink)]"
                  >
                    {COURSES.map((course) => (
                      <option key={course.id} value={course.title}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                  <a
                    href={enrollmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center rounded-sm bg-[var(--wa)] px-7 text-base font-semibold text-white transition-colors hover:bg-[var(--wa-hover)] whitespace-nowrap shrink-0"
                  >
                    Escribir por WhatsApp
                  </a>
                </div>
              </div>

              <div className="border-t border-[var(--line)] pt-5 text-[var(--ink-muted)] space-y-1.5">
                <p>
                  Teléfonos:{' '}
                  <a
                    href="tel:+573008949904"
                    className="font-semibold tabular-nums text-[var(--link)] hover:underline underline-offset-4"
                  >
                    300 894 9904
                  </a>{' '}
                  y{' '}
                  <a
                    href="tel:+573136951184"
                    className="font-semibold tabular-nums text-[var(--link)] hover:underline underline-offset-4"
                  >
                    313 695 1184
                  </a>
                </p>
                <p>
                  Correo:{' '}
                  <a
                    href="mailto:isicolombia2025@gmail.com"
                    className="font-semibold text-[var(--link)] hover:underline underline-offset-4"
                  >
                    isicolombia2025@gmail.com
                  </a>
                </p>
                <p>
                  <a
                    href="https://www.facebook.com/isisedevalledupar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--link)] hover:underline underline-offset-4"
                  >
                    Facebook: ISI Sede Valledupar
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[var(--blue)] bg-[var(--soft)] py-10 pb-20 text-sm text-[var(--ink-muted)]">
        <div className="mx-auto max-w-[1120px] px-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <strong className="font-display text-lg font-bold text-[var(--ink)]">
              ISI Valledupar
            </strong>{' '}
            · Formación en seguridad privada.
          </p>
          <p>Contenido pendiente de aprobación.</p>
        </div>
      </footer>
    </div>
  );
}
