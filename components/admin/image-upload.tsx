"use client";

import { useRef, useState } from "react";
import { btn, cx, inputCls } from "./ui";

/** Uploads to /api/admin/upload and reports the stored URL. A URL can also be pasted. */
export function ImageUpload({ value, onChange, label = "Image" }: { value: string | null; onChange: (url: string | null) => void; label?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const body = new FormData();
      body.set("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error?.message ?? "Upload failed");
      onChange(json.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-bold text-ink-2">{label}</span>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files[0];
          if (f) upload(f);
        }}
        className={cx("flex flex-wrap items-center gap-3 rounded-xl border-2 border-dotted p-3", value ? "border-line" : "border-line-2")}
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- arbitrary uploaded URL
          <img src={value} alt="" className="h-16 max-w-40 rounded-lg border border-line bg-bg object-contain" />
        ) : (
          <span className="text-sm text-muted">Drop an image here or</span>
        )}
        <input
          ref={input}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="sr-only"
          onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
        />
        <button type="button" onClick={() => input.current?.click()} disabled={busy} className={cx(btn.soft, btn.small)}>
          {busy ? "Uploading…" : value ? "Replace" : "Choose file"}
        </button>
        {value && (
          <button type="button" onClick={() => onChange(null)} className={cx(btn.danger, btn.small)}>
            Remove
          </button>
        )}
      </div>
      <input
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value.trim() || null)}
        placeholder="…or paste an image URL"
        className={cx(inputCls, "h-8 text-xs")}
      />
      {error && <span className="text-xs font-semibold text-bad-ink">{error}</span>}
    </div>
  );
}
