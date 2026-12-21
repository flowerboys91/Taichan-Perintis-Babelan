"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  Calendar,
  Check,
  Copy,
  Flame,
  MessageCircle,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BULK_ORDER_TIERS,
  CATERING_SUITABLE_FOR,
  EVENT_TYPES,
  SATE_VARIANTS,
} from "@/data/catering";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/Reveal";

function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

export function CateringSection() {
  const [customerName, setCustomerName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventType, setEventType] = useState<string>(EVENT_TYPES[0]);
  const [quantity, setQuantity] = useState<string>("50");
  const [variant, setVariant] = useState<string>(SATE_VARIANTS[2]);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedAdminId, setSelectedAdminId] = useState<string>(
    SITE_CONFIG.whatsappContacts[1].id
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }, []);

  const selectedAdmin =
    SITE_CONFIG.whatsappContacts.find((c) => c.id === selectedAdminId) ??
    SITE_CONFIG.whatsappContacts[0];

  const numericQty = Number(quantity) || 0;
  const matchedTier = BULK_ORDER_TIERS.find((t) => t.skewers === numericQty);
  const estimatedPriceText = matchedTier
    ? matchedTier.priceLabel
    : numericQty >= 10
      ? `Estimasi ~${formatRupiah(Math.round(numericQty * 2500))}`
      : "Pilih minimal 10 tusuk";

  const whatsappMessage = useMemo(() => {
    const formattedDate = eventDate || "(Tanggal belum diisi)";
    return [
      "Halo Sate Taichan Perintis, saya ingin mengajukan permintaan Pesanan Besar / Katering:",
      "",
      `• Nama Pelanggan: ${customerName.trim() || "-"}`,
      `• Nomor WhatsApp: ${whatsappNumber.trim() || "-"}`,
      `• Tanggal Acara: ${formattedDate}`,
      `• Jenis Acara: ${eventType}`,
      `• Estimasi Jumlah: ${quantity || "-"} tusuk (${estimatedPriceText})`,
      `• Varian Sate: ${variant}`,
      `• Alamat Pengiriman: ${deliveryAddress.trim() || "-"}`,
      `• Catatan Tambahan: ${notes.trim() || "-"}`,
      "",
      "Mohon informasi ketersediaan jadwal untuk tanggal tersebut. Terima kasih!",
    ].join("\n");
  }, [
    customerName,
    whatsappNumber,
    eventDate,
    eventType,
    quantity,
    estimatedPriceText,
    variant,
    deliveryAddress,
    notes,
  ]);

  const validateAndBuildUrl = (): string | null => {
    if (!customerName.trim()) {
      setFormError("Mohon isi nama pelanggan terlebih dahulu.");
      return null;
    }
    if (!whatsappNumber.trim()) {
      setFormError("Mohon isi nomor WhatsApp yang dapat dihubungi.");
      return null;
    }
    if (!eventDate) {
      setFormError("Mohon pilih tanggal acara yang diinginkan.");
      return null;
    }
    if (numericQty < 10) {
      setFormError("Estimasi jumlah pesanan besar minimal 10 tusuk.");
      return null;
    }
    if (!deliveryAddress.trim()) {
      setFormError("Mohon isi alamat pengiriman atau lokasi acara.");
      return null;
    }
    setFormError(null);
    return `https://wa.me/${selectedAdmin.rawNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = validateAndBuildUrl();
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="catering"
      className="border-b border-white/10 bg-[#141414] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-orange">
                <Users className="h-4 w-4" aria-hidden="true" />
                Pesanan Besar &amp; Katering
              </span>
              <h2 className="mt-2 font-display text-4xl tracking-wide text-white sm:text-5xl lg:text-6xl">
                SIAPKAN SATE TAICHAN UNTUK{" "}
                <span className="text-brand-amber">ACARA SPESIALMU</span>
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-brand-muted">
              Butuh konsumsi dalam jumlah banyak untuk tanggal mendatang? Cek referensi
              harga paket tusukan di bawah, lalu kirim permintaan pesanan lebih awal
              langsung ke WhatsApp admin kami.
            </p>
          </div>
        </Reveal>

        {/* Suitable For Cards */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CATERING_SUITABLE_FOR.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 50}>
              <div className="h-full rounded-2xl border border-white/10 bg-brand-surface p-4 transition-colors hover:border-brand-orange/50">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-brand-amber"
                    aria-hidden="true"
                  />
                  <h3 className="font-bold text-white">{item.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Main 2-Column Layout: Bulk Pricing Reference + Pre-Order Inquiry Form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: 19-Tier Bulk Pricing Reference */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-2xl border border-white/10 bg-brand-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-3xl tracking-wide text-white">
                      REFERENSI HARGA PARTAI BESAR
                    </h3>
                    <p className="mt-1 text-xs text-brand-muted">
                      Klik salah satu jumlah tusuk untuk mengisi formulir otomatis.
                    </p>
                  </div>
                  <Flame
                    className="h-6 w-6 shrink-0 text-brand-orange"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                  {BULK_ORDER_TIERS.map((tier) => {
                    const isSelected = numericQty === tier.skewers;
                    return (
                      <button
                        key={tier.skewers}
                        type="button"
                        onClick={() => setQuantity(String(tier.skewers))}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${
                          isSelected
                            ? "border-brand-orange bg-brand-orange/20 text-white shadow-glow"
                            : "border-white/10 bg-[#111111] text-white/85 hover:border-brand-amber/50"
                        }`}
                      >
                        <span className="text-xs font-bold">{tier.skewers} tusuk</span>
                        <span className="font-display text-base tracking-wide text-brand-amber">
                          {tier.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-[#111111] p-4 text-xs leading-relaxed text-brand-muted">
                  <strong className="text-white">Catatan Katering:</strong> Harga di
                  atas merupakan referensi untuk varian reguler. Untuk kebutuhan lebih
                  dari 100 tusuk atau kombinasi dengan Sate Mentai &amp; Lontong, admin
                  akan menghitungkan rincian terbaik via WhatsApp.
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Pre-Order Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-brand-orange/35 bg-brand-surface p-5 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
                      PESAN UNTUK ACARA
                    </span>
                    <h3 className="mt-1 font-display text-3xl tracking-wide text-white">
                      FORMULIR PEMESANAN KATERING WHATSAPP
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-3 py-1.5 text-xs font-semibold text-brand-amber">
                    <Calendar className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
                    Pesan Tanggal Mendatang
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-semibold text-red-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Nama Pelanggan <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="customerName"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Contoh: Budi Santoso"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand-orange focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="whatsappNumber"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Nomor WhatsApp <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="whatsappNumber"
                      type="tel"
                      required
                      value={whatsappNumber}
                      onChange={(e) => {
                        setWhatsappNumber(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Contoh: 081234567890"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand-orange focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Tanggal Acara <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="eventDate"
                      type="date"
                      required
                      min={todayIso}
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-brand-orange focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Jenis Acara
                    </label>
                    <select
                      id="eventType"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-brand-orange focus:outline-none"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quantity"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Estimasi Jumlah (Tusuk){" "}
                      <span className="text-brand-orange">*</span>
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="quantity"
                        type="number"
                        min={10}
                        step={5}
                        required
                        value={quantity}
                        onChange={(e) => {
                          setQuantity(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        className="w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-brand-orange focus:outline-none"
                      />
                      <span className="shrink-0 rounded-lg border border-brand-amber/30 bg-[#111111] px-3 py-2.5 text-xs font-bold text-brand-amber">
                        {estimatedPriceText}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="variant"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Varian Sate
                    </label>
                    <select
                      id="variant"
                      value={variant}
                      onChange={(e) => setVariant(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white focus:border-brand-orange focus:outline-none"
                    >
                      {SATE_VARIANTS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="deliveryAddress"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Alamat Pengiriman / Lokasi Acara{" "}
                      <span className="text-brand-orange">*</span>
                    </label>
                    <input
                      id="deliveryAddress"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => {
                        setDeliveryAddress(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Contoh: Perumahan Pondok Ungu Permai Blok A2, Babelan, Bekasi"
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand-orange focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="notes"
                      className="block text-xs font-bold uppercase tracking-wider text-white/90"
                    >
                      Catatan Tambahan
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: Tambah 20 lontong, sambal dipisah, dikirim jam 18:30 WIB."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand-orange focus:outline-none"
                    />
                  </div>
                </div>

                {/* Admin Target Selector */}
                <div className="mt-5">
                  <span className="block text-xs font-bold uppercase tracking-wider text-white/90">
                    Kirim ke Admin WhatsApp
                  </span>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {SITE_CONFIG.whatsappContacts.map((admin) => {
                      const active = admin.id === selectedAdminId;
                      return (
                        <button
                          key={admin.id}
                          type="button"
                          onClick={() => setSelectedAdminId(admin.id)}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            active
                              ? "border-brand-orange bg-brand-orange/15 text-white"
                              : "border-white/10 bg-[#111111] text-white/75 hover:border-white/30"
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold">{admin.label}</p>
                            <p className="text-[11px] text-brand-muted">
                              {admin.displayNumber}
                            </p>
                          </div>
                          <MessageCircle
                            className={`h-4 w-4 ${
                              active ? "text-brand-orange" : "text-white/40"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live WhatsApp Message Preview */}
                <div className="mt-5 rounded-xl border border-white/10 bg-[#111111] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-amber">
                      Pratinjau Pesan WhatsApp
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-brand-surface px-2.5 py-1 text-[11px] font-semibold text-white/80 transition-colors hover:border-brand-orange hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Salin Teks
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-white/75">
                    {whatsappMessage}
                  </pre>
                </div>

                {/* Submit Button & Disclaimer */}
                <div className="mt-5 flex flex-col gap-3">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-orange px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-[#ff7d34] hover:shadow-glow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-amber"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Kirim Permintaan Pesanan via WhatsApp
                  </button>
                  <p className="text-center text-xs text-brand-muted">
                    Formulir ini tidak memproses pembayaran otomatis maupun mengonfirmasi
                    slot secara langsung. Admin kami akan mengonfirmasi ketersediaan &amp;
                    detail pesanan melalui WhatsApp.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
