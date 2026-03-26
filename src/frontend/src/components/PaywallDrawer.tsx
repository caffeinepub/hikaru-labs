import { Check, Crown, X } from "lucide-react";
import { useEffect, useState } from "react";

interface PaywallDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const FEATURES = [
  "Unlock all widget packs",
  "Premium wallpapers & themes",
  "Exclusive drops & early access",
];

export function PaywallDrawer({ isOpen, onClose }: PaywallDrawerProps) {
  const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
      setAnimating(true);
    } else if (visible) {
      setAnimating(false);
      const timer = setTimeout(() => setVisible(false), 400);
      return () => clearTimeout(timer);
    }
  }, [isOpen, visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50" data-ocid="paywall.modal">
      {/* Backdrop */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Close paywall"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        style={{
          animation: animating
            ? "fadeIn 0.3s ease forwards"
            : "fadeOut 0.3s ease forwards",
        }}
        onClick={onClose}
        onKeyUp={(e) => e.key === "Escape" && onClose()}
      />

      {/* Sheet */}
      <div
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl"
        style={{
          background: "linear-gradient(180deg, #0f0f0f 0%, #080808 100%)",
          borderTop: "1px solid rgba(250,214,165,0.2)",
          maxHeight: "82vh",
          animation: animating
            ? "slideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards"
            : "slideDown 0.35s cubic-bezier(0.6, 0, 0.8, 0.4) forwards",
          boxShadow: "0 -20px 80px rgba(250,214,165,0.08)",
          overflowY: "auto",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div
            className="w-10 h-1 rounded-full"
            style={{ background: "rgba(250,214,165,0.4)" }}
          />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full transition-colors"
          style={{
            background: "rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.5)",
          }}
          data-ocid="paywall.close_button"
        >
          <X size={16} />
        </button>

        {/* Content */}
        <div className="px-6 pb-10 pt-2 flex flex-col items-center text-center">
          {/* Crown icon */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
            style={{
              background:
                "linear-gradient(135deg, rgba(250,214,165,0.15) 0%, rgba(201,168,122,0.1) 100%)",
              border: "1px solid rgba(250,214,165,0.2)",
            }}
          >
            <Crown size={28} style={{ color: "#FAD6A5" }} />
          </div>

          {/* Title */}
          <h2
            className="text-3xl font-bold mb-1"
            style={{
              background:
                "linear-gradient(135deg, #FAD6A5 0%, #f0b86a 50%, #FAD6A5 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Hikaru Labs Pro
          </h2>
          <p
            className="text-sm mb-6"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Everything. Unlocked. Forever.
          </p>

          {/* Price */}
          <div className="mb-6">
            <div className="flex items-baseline justify-center gap-1">
              <span
                className="text-lg font-medium"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                ₹
              </span>
              <span className="text-6xl font-bold text-white">599</span>
            </div>
            <p
              className="text-sm mt-1"
              style={{ color: "rgba(250,214,165,0.6)" }}
            >
              Lifetime Access · One-time payment
            </p>
          </div>

          {/* Divider */}
          <div
            className="w-full mb-6"
            style={{ height: "1px", background: "rgba(255,255,255,0.06)" }}
          />

          {/* Feature bullets */}
          <div className="w-full space-y-3 mb-8">
            {FEATURES.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-left">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(250,214,165,0.15)",
                    border: "1px solid rgba(250,214,165,0.3)",
                  }}
                >
                  <Check size={12} style={{ color: "#FAD6A5" }} />
                </div>
                <span
                  className="text-sm"
                  style={{ color: "rgba(255,255,255,0.75)" }}
                >
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            type="button"
            className="w-full py-4 rounded-full text-base font-bold transition-all active:scale-95"
            style={{
              background: "linear-gradient(135deg, #FAD6A5 0%, #c9a87a 100%)",
              color: "#050505",
              boxShadow: "0 8px 30px rgba(250,214,165,0.3)",
            }}
            data-ocid="paywall.primary_button"
          >
            Unlock Pro — ₹599
          </button>

          {/* Restore */}
          <button
            type="button"
            className="mt-4 text-sm transition-colors"
            style={{ color: "rgba(255,255,255,0.3)" }}
            data-ocid="paywall.secondary_button"
          >
            Restore Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
