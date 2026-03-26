import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Toaster } from "@/components/ui/sonner";
import { Download, Lock, LogOut, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PaywallDrawer } from "./components/PaywallDrawer";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";

interface Widget {
  id: string;
  image: string;
  label: string;
  locked: boolean;
}

interface Pack {
  id: string;
  name: string;
  tag: string;
  wallpaper: string;
  widgets: Widget[];
  accentColor: string;
}

const PACKS: Pack[] = [
  {
    id: "stealth",
    name: "Black Stealth",
    tag: "Minimal · 6 items",
    wallpaper:
      "/assets/uploads/9._home_wallpaper-019d2937-90b9-722c-905c-025915f22132-8.jpg",
    accentColor: "#FAD6A5",
    widgets: [
      {
        id: "stealth-w1",
        image:
          "/assets/uploads/1._music-019d2937-8dca-75fd-b657-12e631a3dc5d-5.jpg",
        label: "i <3 Music",
        locked: false,
      },
      {
        id: "stealth-w2",
        image:
          "/assets/uploads/7._jj-019d2937-8dbd-715f-996f-b16b93939915-2.jpg",
        label: "Pixel Cat",
        locked: false,
      },
      {
        id: "stealth-w3",
        image:
          "/assets/uploads/8._untitled-019d2937-8dbf-723a-bf09-7cc0502f8cb5-1.jpg",
        label: "Chrome Star",
        locked: true,
      },
      {
        id: "stealth-w4",
        image:
          "/assets/uploads/2._untitled-019d2937-8dff-76da-be29-0e3d281d26de-4.jpg",
        label: "Black Hole",
        locked: true,
      },
    ],
  },
  {
    id: "banana",
    name: "Banana",
    tag: "Fun · 6 items",
    wallpaper:
      "/assets/uploads/9._banana_paradise-019d2955-7f53-715e-affd-d6d601ce426e-4.png",
    accentColor: "#facc15",
    widgets: [
      {
        id: "banana-w1",
        image:
          "/assets/uploads/2._untitled-019d2955-7b86-721d-91ed-85890438369e-1.jpg",
        label: "Minion Buddy",
        locked: false,
      },
      {
        id: "banana-w2",
        image:
          "/assets/uploads/6._untitled-019d2955-7bae-7541-aeec-04a7149fb9ce-2.jpg",
        label: "Banana Cat",
        locked: false,
      },
      {
        id: "banana-w3",
        image:
          "/assets/uploads/3._untitled-019d2955-7bca-72d9-81c6-7a87d7c26b29-3.jpg",
        label: "Minion Gang",
        locked: true,
      },
      {
        id: "banana-w4",
        image:
          "/assets/uploads/6._untitled-019d2955-7bae-7541-aeec-04a7149fb9ce-2.jpg",
        label: "Tropical Vibes",
        locked: true,
      },
    ],
  },
];

const COMING_SOON_PACKS = [
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    tag: "Neon · 8 items",
    accent: "#00f5ff",
    emoji: "🌐",
  },
  {
    id: "pastel",
    name: "Aesthetic Pastel",
    tag: "Soft · 8 items",
    accent: "#f8a4c8",
    emoji: "🌸",
  },
  {
    id: "dark-academia",
    name: "Dark Academia",
    tag: "Moody · 8 items",
    accent: "#c8a96e",
    emoji: "📚",
  },
  {
    id: "lofi",
    name: "Lo-Fi Chill",
    tag: "Chill · 8 items",
    accent: "#a78bfa",
    emoji: "🎧",
  },
];

function WallpaperHero({
  src,
  packName,
  accentColor,
}: { src: string; packName: string; accentColor: string }) {
  const imgRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!imgRef.current) return;
      const rect = imgRef.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const vCenter = window.innerHeight / 2;
      setOffset((center - vCenter) * 0.18);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={imgRef}
      className="relative w-full overflow-hidden"
      style={{ height: "clamp(280px, 55vw, 480px)", borderRadius: "20px" }}
    >
      <img
        src={src}
        alt={`${packName} wallpaper`}
        className="w-full h-full object-cover"
        style={{
          transform: `translateY(${offset}px) scale(1.12)`,
          transition: "transform 0.05s linear",
          willChange: "transform",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: "60%",
          background:
            "linear-gradient(to top, #050505 0%, rgba(5,5,5,0.6) 50%, transparent 100%)",
        }}
      />
      <div className="absolute bottom-5 left-5">
        <span
          className="text-xs font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full"
          style={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(10px)",
            border: `1px solid ${accentColor}40`,
            color: accentColor,
          }}
        >
          {packName} Pack
        </span>
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${accentColor}18 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}

type BentoLayout = "stealth" | "banana";

function getBentoStyle(
  _layout: BentoLayout,
  _index: number,
): React.CSSProperties {
  return { aspectRatio: "1/1" };
}

function WidgetTile({
  widget,
  style,
  onClick,
}: { widget: Widget; style: React.CSSProperties; onClick: () => void }) {
  return (
    <button
      type="button"
      className="bento-tile text-left cursor-pointer"
      style={{
        ...style,
        background: "#111",
        position: "relative",
        display: "block",
        width: "100%",
      }}
      onClick={onClick}
      data-ocid={`pack.item.${widget.id}`}
    >
      <img
        src={widget.image}
        alt={widget.label}
        className="w-full h-full object-cover"
        style={{
          filter: widget.locked ? "blur(6px) brightness(0.5)" : "none",
          transition: "filter 0.3s ease",
        }}
      />

      {widget.locked ? (
        <>
          <div className="absolute inset-0 shimmer-overlay" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(250,214,165,0.15)",
                border: "1px solid rgba(250,214,165,0.35)",
                backdropFilter: "blur(8px)",
              }}
            >
              <Lock size={16} style={{ color: "#FAD6A5" }} />
            </div>
            <span
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "rgba(250,214,165,0.7)" }}
            >
              Pro
            </span>
          </div>
          <div
            className="absolute bottom-0 inset-x-0 px-2 py-1.5"
            style={{ background: "rgba(0,0,0,0.5)" }}
          >
            <p
              className="text-xs truncate"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              {widget.label}
            </p>
          </div>
        </>
      ) : (
        <div
          className="absolute inset-0 flex items-end justify-start p-3 opacity-0 hover:opacity-100 transition-opacity"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <Download size={12} style={{ color: "#FAD6A5" }} />
            <span className="text-xs font-medium" style={{ color: "#FAD6A5" }}>
              Free
            </span>
          </div>
        </div>
      )}
    </button>
  );
}

function BentoGrid({
  widgets,
  layout,
  onWidgetClick,
}: {
  widgets: Widget[];
  layout: BentoLayout;
  onWidgetClick: (w: Widget) => void;
}) {
  return (
    <div
      className="w-full"
      style={{
        display: "grid",
        gap: "10px",
        gridTemplateColumns: "1fr 1fr",
      }}
    >
      {widgets.map((w, i) => (
        <WidgetTile
          key={w.id}
          widget={w}
          style={getBentoStyle(layout, i)}
          onClick={() => onWidgetClick(w)}
        />
      ))}
    </div>
  );
}

function PackSection({
  pack,
  onPaywall,
}: { pack: Pack; onPaywall: () => void }) {
  const handleWidget = useCallback(
    (w: Widget) => {
      if (w.locked) {
        onPaywall();
      } else {
        toast.success(`"${w.label}" widget downloaded!`, {
          style: {
            background: "#111",
            border: "1px solid rgba(250,214,165,0.2)",
            color: "#fff",
          },
          icon: "⬇️",
        });
      }
    },
    [onPaywall],
  );

  return (
    <section className="mb-16" data-ocid={`${pack.id}.section`}>
      <div className="flex items-center justify-between mb-4 px-1">
        <div>
          <h2
            className="text-2xl font-bold"
            style={{
              background: `linear-gradient(135deg, ${pack.accentColor} 0%, #FAD6A5 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {pack.name}
          </h2>
          <p
            className="text-xs mt-0.5"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            {pack.tag}
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: pack.accentColor }}
          />
          Free · 2 open
        </div>
      </div>

      <div className="mb-3">
        <WallpaperHero
          src={pack.wallpaper}
          packName={pack.name}
          accentColor={pack.accentColor}
        />
      </div>

      <BentoGrid
        widgets={pack.widgets}
        layout={(pack.id as BentoLayout) || "stealth"}
        onWidgetClick={handleWidget}
      />
    </section>
  );
}

function ComingSoonSection() {
  return (
    <section className="mb-16" data-ocid="coming_soon.section">
      <div className="flex items-center gap-3 mb-6 px-1">
        <div
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(250,214,165,0.3))",
          }}
        />
        <div className="flex items-center gap-2">
          <Sparkles size={14} style={{ color: "#FAD6A5" }} />
          <h2
            className="text-sm font-bold uppercase tracking-[0.25em]"
            style={{
              background: "linear-gradient(135deg, #FAD6A5 0%, #c9a87a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            More Packs Coming Soon
          </h2>
          <Sparkles size={14} style={{ color: "#FAD6A5" }} />
        </div>
        <div
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(90deg, rgba(250,214,165,0.3), transparent)",
          }}
        />
      </div>

      <div
        className="rounded-2xl p-4 mb-4"
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(250,214,165,0.1)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
          }}
        >
          {COMING_SOON_PACKS.map((pack, i) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="relative overflow-hidden rounded-xl"
              style={{
                aspectRatio: "1/1",
                background: `linear-gradient(135deg, rgba(${hexToRgb(pack.accent)},0.06) 0%, rgba(0,0,0,0.4) 100%)`,
                border: `1px solid ${pack.accent}22`,
              }}
              data-ocid={`coming_soon.item.${i + 1}`}
            >
              {/* Shimmer overlay */}
              <div className="absolute inset-0 coming-soon-shimmer" />

              {/* Blurred bg dots */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ fontSize: "clamp(36px, 10vw, 60px)", opacity: 0.12 }}
              >
                {pack.emoji}
              </div>

              {/* Lock badge */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: i * 0.3,
                  }}
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    background: `rgba(${hexToRgb(pack.accent)},0.12)`,
                    border: `1px solid ${pack.accent}50`,
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <Lock size={15} style={{ color: pack.accent }} />
                </motion.div>
                <span
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: pack.accent, opacity: 0.9 }}
                >
                  Soon
                </span>
              </div>

              {/* Pack name */}
              <div
                className="absolute bottom-0 inset-x-0 px-2 py-2"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)",
                }}
              >
                <p
                  className="text-xs font-semibold truncate"
                  style={{ color: "rgba(255,255,255,0.7)" }}
                >
                  {pack.name}
                </p>
                <p
                  className="text-[10px] truncate"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {pack.tag}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs" style={{ color: "rgba(250,214,165,0.4)" }}>
            ✦ New packs drop every week — stay tuned
          </p>
        </div>
      </div>
    </section>
  );
}

function hexToRgb(hex: string): string {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

// ─── Sign-In Dialog ──────────────────────────────────────────────────────────

function SignInDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { login, isLoggingIn, loginStatus } = useInternetIdentity();

  useEffect(() => {
    if (loginStatus === "success") {
      onOpenChange(false);
    }
  }, [loginStatus, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="border-0 p-0 overflow-hidden"
        style={{
          background: "#0a0a0a",
          border: "1px solid rgba(250,214,165,0.15)",
          maxWidth: 380,
          borderRadius: 20,
        }}
        data-ocid="signin.dialog"
      >
        {/* Gold accent top bar */}
        <div
          className="h-0.5 w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, #FAD6A5 40%, #c9a87a 60%, transparent)",
          }}
        />

        <div className="px-6 pt-6 pb-7">
          <DialogHeader className="mb-5">
            <div className="flex items-center justify-center mb-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{
                  background: "rgba(250,214,165,0.08)",
                  border: "1px solid rgba(250,214,165,0.2)",
                }}
              >
                <span className="text-xl">✦</span>
              </div>
            </div>
            <DialogTitle
              className="text-center text-xl font-bold"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #FAD6A5 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Welcome to Hikaru Labs
            </DialogTitle>
            <p
              className="text-center text-xs mt-1"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              Secure, decentralized sign-in
            </p>
          </DialogHeader>

          <button
            type="button"
            onClick={() => login()}
            disabled={isLoggingIn}
            className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2.5 transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FAD6A5 0%, #c9a87a 100%)",
              color: "#050505",
              boxShadow: "0 4px 20px rgba(250,214,165,0.2)",
              opacity: isLoggingIn ? 0.7 : 1,
            }}
            data-ocid="signin.primary_button"
          >
            {isLoggingIn ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <span className="text-base">✦</span>
                Continue with Internet Identity
              </>
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const { identity, clear, isInitializing } = useInternetIdentity();
  const { actor } = useActor();

  const isLoggedIn = !!identity;
  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal
    ? `${principal.slice(0, 5)}...${principal.slice(-3)}`
    : "";

  // Register user profile on login
  useEffect(() => {
    if (!identity || !actor || !shortPrincipal) return;
    actor
      .saveCallerUserProfile({ name: shortPrincipal })
      .then(() => {
        toast.success(`Welcome! Signed in as ${shortPrincipal}`, {
          style: {
            background: "#111",
            border: "1px solid rgba(250,214,165,0.2)",
            color: "#fff",
          },
          icon: "✦",
        });
      })
      .catch(() => {
        // silently ignore profile save errors
      });
  }, [identity, actor, shortPrincipal]);

  return (
    <div style={{ background: "#050505", minHeight: "100dvh" }}>
      <Toaster position="bottom-center" />

      <header
        className="sticky top-0 z-40 glass"
        style={{
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <img
          src="/assets/generated/hikaru-icon.dim_200x200.png"
          alt="Hikaru Labs icon"
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            objectFit: "cover",
          }}
        />
        <img
          src="/assets/generated/hikaru-logo-transparent.dim_400x120.png"
          alt="Hikaru Labs"
          style={{ height: 28, objectFit: "contain" }}
        />

        <div className="flex items-center gap-2">
          {!isInitializing &&
            (isLoggedIn ? (
              <button
                type="button"
                onClick={() => {
                  clear();
                  toast("Signed out", {
                    style: {
                      background: "#111",
                      border: "1px solid rgba(250,214,165,0.2)",
                      color: "#fff",
                    },
                  });
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
                style={{
                  background: "rgba(250,214,165,0.08)",
                  border: "1px solid rgba(250,214,165,0.2)",
                  color: "#FAD6A5",
                }}
                data-ocid="header.secondary_button"
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold"
                  style={{
                    background: "rgba(250,214,165,0.2)",
                    color: "#FAD6A5",
                  }}
                >
                  {shortPrincipal.slice(0, 1).toUpperCase()}
                </span>
                {shortPrincipal}
                <LogOut size={10} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSignInOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all active:scale-95"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.6)",
                }}
                data-ocid="header.open_modal_button"
              >
                Sign In
              </button>
            ))}
          <button
            type="button"
            onClick={() => setPaywallOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FAD6A5 0%, #c9a87a 100%)",
              color: "#050505",
              boxShadow: "0 4px 16px rgba(250,214,165,0.25)",
              letterSpacing: "0.08em",
            }}
            data-ocid="header.primary_button"
          >
            ✦ PRO
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px" }}>
        <section className="py-12 text-center">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-5"
            style={{
              background: "rgba(250,214,165,0.08)",
              border: "1px solid rgba(250,214,165,0.2)",
              color: "rgba(250,214,165,0.8)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "#FAD6A5" }}
            />
            2 Curated Packs Available
          </div>
          <h1
            className="font-display text-5xl font-bold leading-tight mb-3"
            style={{
              background:
                "linear-gradient(135deg, #ffffff 0%, #FAD6A5 60%, #c9a87a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Personalize
            <br />
            Your World
          </h1>
          <p
            className="text-sm max-w-xs mx-auto"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Curated widget packs for the elite aesthetic
          </p>
          <div
            className="mx-auto mt-8"
            style={{
              height: 1,
              width: 80,
              background:
                "linear-gradient(90deg, transparent, #FAD6A5, transparent)",
            }}
          />
        </section>

        {PACKS.map((pack) => (
          <PackSection
            key={pack.id}
            pack={pack}
            onPaywall={() => setPaywallOpen(true)}
          />
        ))}

        <ComingSoonSection />

        <footer
          className="py-8 text-center border-t"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "rgba(250,214,165,0.5)" }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </main>

      <PaywallDrawer
        isOpen={paywallOpen}
        onClose={() => setPaywallOpen(false)}
      />

      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
    </div>
  );
}
