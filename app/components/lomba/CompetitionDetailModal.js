"use client";

import Image from "next/image";
import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";

/**
 * Competition detail modal showing metadata and bookmark action.
 */
export default function CompetitionDetailModal({
  competition,
  isBookmarked,
  onToggleBookmark,
  onClose,
}) {
  return (
    <Modal
      isOpen={Boolean(competition)}
      onClose={onClose}
      labelledBy="comp-modal-title"
      maxWidthClass="max-w-[520px]"
    >
      {competition && (
        <>
          <div className="relative h-44 w-full bg-[#0F172A]">
            <Image
              src={competition.image}
              alt={competition.title}
              fill
              sizes="520px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#091124]/85 via-[#091124]/30 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-end p-5">
              <span className="inline-block w-fit rounded-full bg-[#1B4D89] px-3 py-0.5 text-[10px] font-bold uppercase text-white">
                {competition.category}
              </span>
              <h2
                id="comp-modal-title"
                className="mt-1.5 text-xl font-bold text-white"
              >
                {competition.title}
              </h2>
            </div>
          </div>

          <div className="p-6">
            <p className="text-sm leading-relaxed text-[#475569]">
              {competition.description}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-[#F8FAFC] p-4 text-xs">
              <div>
                <dt className="text-[#64748B]">Tingkat</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {competition.level}
                </dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Cabang</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {competition.branch}
                </dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Batas Pendaftaran</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {competition.deadlineText}
                </dd>
              </div>
              <div>
                <dt className="text-[#64748B]">Penyelenggara</dt>
                <dd className="mt-0.5 font-semibold text-[#0F172A]">
                  {competition.organizer}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex items-center justify-end gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onToggleBookmark(competition.id)}
              >
                {isBookmarked ? "Hapus Bookmark" : "Simpan Bookmark"}
              </Button>
              <Button onClick={onClose}>Tutup</Button>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
}
