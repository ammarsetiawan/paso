"use client";

import Link from "next/link";
import Alert from "@/app/components/ui/Alert";
import Button from "@/app/components/ui/Button";
import { Input, Textarea } from "@/app/components/ui/Input";

/**
 * Form section for submitting new competition info requests.
 */
export default function RequestLombaForm({
  form,
  onChangeForm,
  statusMessage,
  onSubmit,
}) {
  return (
    <section
      aria-label="Formulir request lomba"
      className="mx-auto w-full max-w-[760px] px-4 py-10 sm:px-6"
    >
      <div className="rounded-[24px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
              Request Informasi Lomba
            </h1>
            <p className="mt-1 text-sm text-[#475569]">
              Ajukan informasi lomba baru agar dapat ditinjau dan ditampilkan di
              portal SMK TI Bazma.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-semibold text-[#334155] transition-colors hover:bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D96F3] focus-visible:ring-offset-2"
          >
            Kembali ke Daftar
          </Link>
        </div>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <Input
            id="req-title"
            type="text"
            label="Nama Lomba"
            placeholder="Contoh: Olimpiade Inovasi Pelajar 2026"
            value={form.title}
            onChange={(e) =>
              onChangeForm((prev) => ({ ...prev, title: e.target.value }))
            }
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="req-category"
              type="text"
              label="Kategori Lomba"
              placeholder="Contoh: Innovation, Islamic, Bahasa"
              value={form.category}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, category: e.target.value }))
              }
            />
            <Input
              id="req-organizer"
              type="text"
              label="Penyelenggara"
              placeholder="Nama instansi atau komunitas"
              value={form.organizer}
              onChange={(e) =>
                onChangeForm((prev) => ({ ...prev, organizer: e.target.value }))
              }
            />
          </div>

          <Textarea
            id="req-notes"
            rows={3}
            label="Tautan / Catatan Tambahan"
            placeholder="Tulis tautan pendaftaran atau detail singkat lomba..."
            value={form.notes}
            onChange={(e) =>
              onChangeForm((prev) => ({ ...prev, notes: e.target.value }))
            }
          />

          <Alert>{statusMessage}</Alert>

          <Button type="submit" size="lg">
            Kirim Pengajuan
          </Button>
        </form>
      </div>
    </section>
  );
}
