"use client";

import Button from "@/app/components/ui/Button";
import Modal from "@/app/components/ui/Modal";

/**
 * Modal displaying footer informational content.
 */
export default function InfoModal({ info, onClose }) {
  return (
    <Modal
      isOpen={Boolean(info)}
      onClose={onClose}
      labelledBy="info-modal-title"
      maxWidthClass="max-w-[440px]"
      panelClassName="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
    >
      {info && (
        <>
          <h2 id="info-modal-title" className="text-lg font-bold text-[#0F172A]">
            {info.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            {info.body}
          </p>
          <div className="mt-5 flex justify-end">
            <Button onClick={onClose}>Tutup</Button>
          </div>
        </>
      )}
    </Modal>
  );
}
