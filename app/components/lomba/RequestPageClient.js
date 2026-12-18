"use client";

import { useState } from "react";
import PortalShell from "../layout/PortalShell";
import RequestLombaForm from "./RequestLombaForm";

/**
 * Client wrapper for the dedicated /request page.
 */
export default function RequestPageClient() {
  const [requestForm, setRequestForm] = useState({
    title: "",
    category: "",
    organizer: "",
    notes: "",
  });
  const [requestStatus, setRequestStatus] = useState("");

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!requestForm.title.trim() || !requestForm.category.trim()) {
      setRequestStatus("Nama lomba dan kategori wajib diisi.");
      return;
    }
    setRequestStatus(
      `Pengajuan "${requestForm.title.trim()}" berhasil dicatat (simulasi placeholder).`
    );
    setRequestForm({ title: "", category: "", organizer: "", notes: "" });
  };

  return (
    <PortalShell>
      <RequestLombaForm
        form={requestForm}
        onChangeForm={setRequestForm}
        statusMessage={requestStatus}
        onSubmit={handleRequestSubmit}
      />
    </PortalShell>
  );
}
