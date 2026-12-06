import { useLayoutEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BatteryFull,
  Download,
  Globe,
  Home,
  LayoutDashboard,
  Receipt,
  SignalHigh,
  Smartphone,
  User,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  APP_FILE_SIZE,
  APP_MIN_ANDROID,
  APP_NAME_LONG,
  APP_VERSION,
  APP_WEB_URL,
} from '@/lib/constants';

gsap.registerPlugin(ScrollTrigger);

const BENEFITS = [
  {
    icon: Smartphone,
    title: 'Untuk Penghuni',
    desc: 'Lihat tagihan & jatuh tempo, lalu upload bukti transfer langsung dari HP.',
  },
  {
    icon: Zap,
    title: 'Untuk Admin',
    desc: 'Kasir POS: transaksi tunai atau transfer selesai di bawah 30 detik.',
  },
  {
    icon: LayoutDashboard,
    title: 'Untuk Owner',
    desc: 'Pantau pemasukan, tingkat hunian, dan tunggakan dalam satu layar.',
  },
];

export default function AppDownloadSection() {
  const shouldReduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const mockupColRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Tilt 3D pada mockup HP, digerakkan posisi pointer
  const rotateX = useSpring(useMotionValue(0), {
    stiffness: 160,
    damping: 18,
    mass: 0.4,
  });
  const rotateY = useSpring(useMotionValue(0), {
    stiffness: 160,
    damping: 18,
    mass: 0.4,
  });

  const hasApk = APK_DOWNLOAD_URL.trim() !== '';
  const hasWeb = APP_WEB_URL.trim() !== '';

  // Reveal scroll dengan GSAP + ScrollTrigger (stagger teks, lalu mockup)
  useLayoutEffect(() => {
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      const textItems = textColRef.current
        ? gsap.utils.toArray<HTMLElement>(textColRef.current.children)
        : [];

      gsap.set(textItems, { opacity: 0, y: 24 });
      gsap.set(mockupColRef.current, { opacity: 0, y: 32, scale: 0.94 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.to(textItems, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
      }).to(
        mockupColRef.current,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
        },
        '-=0.4',
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(py * -14);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section ref={sectionRef} id="aplikasi" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div
          className="relative overflow-hidden rounded-sm bg-primary px-6 py-10 sm:py-12 md:px-10 lg:px-12"
          style={{
            backgroundImage: `
              radial-gradient(ellipse at 85% 0%, rgba(255,255,255,0.14), transparent 45%),
              radial-gradient(ellipse at 0% 100%, rgba(255,255,255,0.10), transparent 45%)
            `,
          }}
        >
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_auto] md:gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
            {/* Kolom teks */}
            <div ref={textColRef}>
              <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
                Aplikasi Pendamping
              </span>

              <h2 className="mt-4 font-sans text-3xl font-black leading-[1.05] tracking-tight text-[#FFFFFF] sm:text-4xl md:text-5xl">
                Kelola Kos dari HP, Tanpa Buku Tulis
              </h2>

              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-white/80 md:text-base">
                {APP_NAME_LONG} melengkapi website ini: pembayaran lebih cepat
                di lapangan, tagihan lebih jelas bagi penghuni, dan pantauan
                bisnis real-time untuk pemilik.
              </p>

              {/* Benefit per persona */}
              <ul className="mt-7 flex flex-col gap-4">
                {BENEFITS.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/25 bg-white/10">
                      <Icon
                        className="h-4.5 w-4.5 text-[#FFFFFF]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#FFFFFF]">
                        {title}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/75">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {hasApk ? (
                  <a
                    href={APK_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    aria-label={`Download APK ${APP_NAME_LONG} (buka di tab baru)`}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#FFFFFF] px-6 py-3 text-sm font-bold tracking-tight text-[#2563EB] transition duration-200 ease-out hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    <Download
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    Download APK Android
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-sm border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold tracking-tight text-white/70"
                  >
                    <Download
                      className="h-4 w-4"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    APK Segera Hadir
                  </span>
                )}

                {hasWeb ? (
                  <a
                    href={APP_WEB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka versi web ${APP_NAME_LONG} (buka di tab baru)`}
                    className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/40 px-6 py-3 text-sm font-bold tracking-tight text-[#FFFFFF] transition duration-200 ease-out hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  >
                    <Globe
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Buka Versi Web
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-sm border border-white/25 px-6 py-3 text-sm font-bold tracking-tight text-white/60"
                  >
                    <Globe
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Versi Web Segera
                  </span>
                )}
              </div>

              {/* Meta info */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70">
                <span>Versi {APP_VERSION}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{APP_FILE_SIZE}</span>
                <span aria-hidden="true">·</span>
                <span>{APP_MIN_ANDROID}</span>
              </div>
              <p className="mt-2 text-xs text-white/50">
                APK diinstal di luar Play Store — izinkan "instal aplikasi
                tidak dikenal" saat diminta oleh HP kamu.
              </p>
            </div>

            {/* Mockup HP — proporsi layar asli (~9:19.5), dengan tilt 3D */}
            <div
              ref={mockupColRef}
              className="mx-auto"
              style={{ perspective: 1000 }}
            >
              <motion.div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{
                  rotateX: shouldReduceMotion ? 0 : rotateX,
                  rotateY: shouldReduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
                animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                }
                className="relative aspect-[9/19.5] w-[210px] rounded-[2.6rem] bg-[#111114] p-[3px] shadow-[0_30px_70px_-18px_rgba(0,0,0,0.5)] sm:w-[225px] md:w-[235px] lg:w-[250px]"
              >
                {/* Tombol fisik */}
                <div
                  className="absolute -left-[2px] top-[18%] h-7 w-[3px] rounded-l-full bg-[#111114]"
                  aria-hidden="true"
                />
                <div
                  className="absolute -left-[2px] top-[25%] h-11 w-[3px] rounded-l-full bg-[#111114]"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-[2px] top-[20%] h-14 w-[3px] rounded-r-full bg-[#111114]"
                  aria-hidden="true"
                />

                {/* Layar */}
                <div className="relative h-full w-full overflow-hidden rounded-[2.35rem] bg-white">
                  {/* Dynamic island */}
                  <div
                    className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-[#111114]"
                    aria-hidden="true"
                  />

                  {/* Status bar */}
                  <div className="flex items-center justify-between px-5 pb-1 pt-3 text-[10px] font-bold tabular-nums text-[#111114]">
                    <span>9:41</span>
                    <div className="flex items-center gap-1 text-[#111114]">
                      <SignalHigh className="h-3 w-3" strokeWidth={2} />
                      <Wifi className="h-3 w-3" strokeWidth={2} />
                      <BatteryFull className="h-3.5 w-3.5" strokeWidth={2} />
                    </div>
                  </div>

                  {/* Konten app */}
                  <div className="flex h-[calc(100%-28px)] flex-col px-4 pt-2">
                    <p className="text-[11px] font-bold text-black/50">
                      Tagihan Saya
                    </p>

                    <div className="mt-2 rounded-sm bg-[#EFF6FF] p-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-[#2563EB]">
                        Tagihan aktif
                      </p>
                      <p className="mt-1 text-xl font-black tracking-tight tabular-nums text-[#111114]">
                        Rp 950.000
                      </p>
                      <p className="mt-0.5 text-[10px] text-black/60">
                        Jatuh tempo: 24 Des 2026
                      </p>
                    </div>

                    <div className="mt-2.5 inline-flex w-fit rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                      Belum Bayar
                    </div>

                    <div className="mt-3 space-y-1.5">
                      <div className="flex items-center justify-between rounded-sm border border-black/10 px-2 py-1.5">
                        <span className="text-[10px] text-black/60">
                          Kamar
                        </span>
                        <span className="text-[10px] font-bold text-[#111114]">
                          VIP 1
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-sm border border-black/10 px-2 py-1.5">
                        <span className="text-[10px] text-black/60">
                          Periode
                        </span>
                        <span className="text-[10px] font-bold text-[#111114]">
                          Des 2026
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 rounded-sm bg-[#2563EB] py-2 text-center text-[11px] font-bold text-[#FFFFFF]">
                      Upload Bukti Transfer
                    </div>

                    {/* Riwayat singkat — pengisi konten area bawah */}
                    <p className="mt-4 text-[10px] font-bold text-black/50">
                      Riwayat
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {['Nov 2026', 'Okt 2026'].map((periode) => (
                        <div
                          key={periode}
                          className="flex items-center justify-between rounded-sm border border-black/10 px-2 py-1.5"
                        >
                          <span className="text-[10px] text-black/60">
                            {periode}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-600">
                            Lunas
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex-1" />

                    {/* Bottom nav */}
                    <div className="flex items-center justify-around border-t border-black/10 py-2">
                      <div className="flex flex-col items-center gap-0.5 text-[#2563EB]">
                        <Home className="h-4 w-4" strokeWidth={2} />
                        <span className="text-[8px] font-bold">Beranda</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 text-black/35">
                        <Receipt className="h-4 w-4" strokeWidth={1.75} />
                        <span className="text-[8px] font-bold">Tagihan</span>
                      </div>
                      <div className="flex flex-col items-center gap-0.5 text-black/35">
                        <User className="h-4 w-4" strokeWidth={1.75} />
                        <span className="text-[8px] font-bold">Akun</span>
                      </div>
                    </div>

                    {/* Home indicator */}
                    <div
                      className="mx-auto mb-1.5 mt-1 h-1 w-24 rounded-full bg-black/20"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}