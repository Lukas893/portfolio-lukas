"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Heart, QrCode, Copy, Check, X } from "lucide-react";

const PIX_KEY = "62993698573";
const PIX_PHONE_E164 = "+5562993698573";

function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? (crc << 1) ^ 0x1021 : crc << 1;
    }
  }
  return (crc & 0xffff).toString(16).toUpperCase().padStart(4, "0");
}

function buildPixPayload(key: string, name: string, city: string): string {
  const field = (id: string, value: string) =>
    `${id}${value.length.toString().padStart(2, "0")}${value}`;

  const merchantAccount = field(
    "26",
    field("00", "BR.GOV.BCB.PIX") + field("01", key)
  );
  const additionalData = field("62", field("05", "***"));

  const base =
    field("00", "01") +
    merchantAccount +
    field("52", "0000") +
    field("53", "986") +
    field("58", "BR") +
    field("59", name.slice(0, 25)) +
    field("60", city.slice(0, 15)) +
    additionalData +
    "6304";

  return base + crc16(base);
}

const PIX_PAYLOAD = buildPixPayload(PIX_PHONE_E164, "LUKAS MACEDO", "ANAPOLIS");

export default function ApoiarPage() {
  const shouldReduceMotion = useReducedMotion();
  const [showQr, setShowQr] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!showQr) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQr(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showQr]);

  const handleCopyKey = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PIX_KEY;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      aria-labelledby="apoiar-heading"
      className="px-4 sm:px-6 pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 18, filter: "blur(4px)" }
        }
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-xl mx-auto w-full text-center space-y-8"
      >
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center mx-auto">
            <Heart className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8] block">
            — APOIO AOS PROJETOS
          </span>
          <h1
            id="apoiar-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA]"
          >
            Apoie meu trabalho
          </h1>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Se você curtiu meus projetos ou quer incentivar o desenvolvimento de
            novas ferramentas e estudos, qualquer contribuição via Pix faz a
            diferença.
          </p>
        </div>

        <div className="jarvis-glass jarvis-card-hover p-6 sm:p-8 rounded-2xl space-y-5">
          <div className="w-11 h-11 rounded-xl bg-[#050811] border border-[#38BDF8]/20 flex items-center justify-center mx-auto">
            <QrCode className="w-5 h-5 text-[#00F0FF]" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#F5F7FA]">PIX</h2>
            <p className="text-xs text-[#9CA3AF]">
              Transferência instantânea — valor livre
            </p>
          </div>

          <p className="font-mono text-xs text-[#9CA3AF]">
            Chave (Celular):{" "}
            <span className="text-[#F5F7FA] font-semibold">{PIX_KEY}</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowQr(true)}
              className="w-full sm:w-auto font-mono text-xs font-semibold px-5 py-2.5 rounded-lg bg-[#10B981] text-[#050811] hover:bg-[#10B981]/90 jarvis-btn-hover inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(16,185,129,0.22)]"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>MOSTRAR CÓDIGO QR</span>
            </button>

            <button
              type="button"
              onClick={handleCopyKey}
              className="w-full sm:w-auto font-mono text-xs px-5 py-2.5 rounded-lg bg-[#050811]/85 border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                  <span className="text-[#10B981]">CHAVE COPIADA</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>COPIAR CHAVE PIX</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Modal QR Code */}
      <AnimatePresence>
        {showQr && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pix-qr-title"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setShowQr(false)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full max-w-sm rounded-2xl bg-[#0D1117] border border-[#38BDF8]/25 p-6 text-center space-y-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowQr(false)}
                aria-label="Fechar modal do QR Code"
                className="absolute top-4 right-4 p-1.5 rounded-lg text-[#9CA3AF] hover:text-[#F5F7FA] hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#10B981]">
                  PIX · VALOR LIVRE
                </span>
                <h3
                  id="pix-qr-title"
                  className="text-lg font-semibold text-[#F5F7FA]"
                >
                  Escaneie com o app do banco
                </h3>
              </div>

              <div className="bg-white p-4 rounded-xl inline-block mx-auto">
                <QRCodeSVG value={PIX_PAYLOAD} size={200} level="M" />
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs text-[#9CA3AF]">
                  Chave (Celular): <span className="text-[#F5F7FA]">{PIX_KEY}</span>
                </p>
                <button
                  type="button"
                  onClick={handleCopyKey}
                  className="w-full font-mono text-xs py-2.5 px-4 rounded-lg bg-[#050811] border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/60 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                      <span className="text-[#10B981]">CHAVE COPIADA</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>COPIAR CHAVE PIX</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
