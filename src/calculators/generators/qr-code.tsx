"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Select } from "@/components/controls";
import { Notice } from "@/components/notice";
import { QRErrorCorrectLevel, QRTooLongError, drawQR, makeQR, qrPayload, qrSize, type ECName, type QRFields, type QRType } from "@/formulas/qrcode";

const TYPES: { value: QRType; label: string }[] = [
  { value: "text", label: "Text/URL" },
  { value: "wifi", label: "WiFi" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "sms", label: "SMS" },
];
const ENCRYPTION = [
  { value: "WPA", label: "WPA/WPA2" },
  { value: "WEP", label: "WEP" },
  { value: "nopass", label: "None" },
];
const LEVELS = [
  { value: "L", label: "Low (7%)" },
  { value: "M", label: "Medium (15%)" },
  { value: "Q", label: "Quartile (25%)" },
  { value: "H", label: "High (30%)" },
];
const COLOR = { width: "100%", height: 48, border: "1px solid var(--border)", borderRadius: 10, cursor: "pointer" } as const;

export default function Calculator() {
  const [type, setType] = useState<QRType>("text");
  const [f, setF] = useState<QRFields>({ txt: "https://calchub.example.com", wssid: "", wpass: "", wenc: "WPA", email: "", phone: "", smsTo: "", smsBody: "" });
  const [size, setSize] = useState("300");
  const [ec, setEc] = useState("M");
  // Lower case: browsers normalise colour input values that way.
  const [fg, setFg] = useState("#1c1917");
  const [bg, setBg] = useState("#ffffff");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const field = (k: keyof QRFields) => (v: string) => setF((o) => ({ ...o, [k]: v }));
  const data = qrPayload(type, f);
  const px = qrSize(size);
  const level = QRErrorCorrectLevel[ec as ECName] || QRErrorCorrectLevel.M;

  const qr = useMemo(() => {
    if (!data) return null;
    try {
      return { model: makeQR(data, level), error: null };
    } catch (e) {
      // Only over-long text is expected to fail; anything else gets a generic message.
      return { model: null, error: e instanceof QRTooLongError ? e.message : "Could not create a QR code from this text." };
    }
  }, [data, level]);

  // The library set the box's title to the encoded text on each successful
  // code and left it alone otherwise; track the last one the same way.
  const [title, setTitle] = useState<string | undefined>(undefined);
  if (qr?.model && title !== data) setTitle(data);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !qr?.model) return;
    const ctx = canvas.getContext("2d");
    if (ctx) drawQR(ctx, qr.model, { width: px, height: px, colorDark: fg, colorLight: bg });
  }, [qr, px, fg, bg]);

  const error = qr?.error ?? null;
  const status = !data ? "Enter data to generate QR" : error != null ? "" : "Scan with any phone camera";

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !qr?.model) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "qrcode.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const formClass = (t: QRType) => "qr-form mt-3" + (type === t ? "" : " hidden");

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, alignItems: "start" }}>
      <div>
        <div className="tool-actions">
          {TYPES.map((t) => (
            <button key={t.value} type="button" className={"tool-action-btn" + (type === t.value ? " active" : "")} data-t={t.value} onClick={() => setType(t.value)}>
              {t.label}
            </button>
          ))}
        </div>

        <div id="form-text" className={formClass("text")}>
          <label className="form-label" htmlFor="txt">
            Text or URL
          </label>
          <textarea id="txt" className="tool-textarea" style={{ minHeight: 120 }} value={f.txt} onChange={(e) => field("txt")(e.target.value)} />
        </div>
        <div id="form-wifi" className={formClass("wifi")}>
          <div className="form-group">
            <label className="form-label" htmlFor="wssid">
              SSID
            </label>
            <div className="input-wrap">
              <input type="text" id="wssid" placeholder="WiFi name" value={f.wssid} onChange={(e) => field("wssid")(e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="wpass">
              Password
            </label>
            <div className="input-wrap">
              <input type="text" id="wpass" placeholder="Password" value={f.wpass} onChange={(e) => field("wpass")(e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="wenc">
              Encryption
            </label>
            <Select id="wenc" value={f.wenc} onChange={field("wenc")} options={ENCRYPTION} ariaLabel="Encryption" searchable={false} />
          </div>
        </div>
        <div id="form-email" className={formClass("email")}>
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>
            <div className="input-wrap">
              <input type="email" id="email" placeholder="hello@example.com" value={f.email} onChange={(e) => field("email")(e.target.value)} />
            </div>
          </div>
        </div>
        <div id="form-phone" className={formClass("phone")}>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">
              Phone number
            </label>
            <div className="input-wrap">
              <input type="tel" id="phone" placeholder="+1234567890" value={f.phone} onChange={(e) => field("phone")(e.target.value)} />
            </div>
          </div>
        </div>
        <div id="form-sms" className={formClass("sms")}>
          <div className="form-group">
            <label className="form-label" htmlFor="smsTo">
              Phone
            </label>
            <div className="input-wrap">
              <input type="tel" id="smsTo" placeholder="+1234567890" value={f.smsTo} onChange={(e) => field("smsTo")(e.target.value)} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="smsBody">
              Message
            </label>
            <textarea id="smsBody" className="tool-textarea" style={{ minHeight: 80 }} value={f.smsBody} onChange={(e) => field("smsBody")(e.target.value)} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="size">
              Size (px)
            </label>
            <div className="input-wrap">
              <input type="number" id="size" value={size} min={100} max={1000} onChange={(e) => setSize(e.target.value)} />
              <span className="suffix">px</span>
            </div>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="ec">
              Error correction
            </label>
            <Select id="ec" value={ec} onChange={setEc} options={LEVELS} ariaLabel="Error correction" searchable={false} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 8 }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="fg">
              Foreground
            </label>
            <input type="color" id="fg" value={fg} onChange={(e) => setFg(e.target.value)} style={COLOR} />
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label className="form-label" htmlFor="bg">
              Background
            </label>
            <input type="color" id="bg" value={bg} onChange={(e) => setBg(e.target.value)} style={COLOR} />
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <div
          id="qrBox"
          title={title}
          style={{ background: "white", padding: 24, borderRadius: 14, display: "inline-block", border: "1px solid var(--border-soft)", minWidth: 280, minHeight: 280 }}
        >
          {qr?.model && <canvas ref={canvasRef} width={px} height={px} style={{ display: "block", maxWidth: "100%" }} aria-label="QR code" role="img" />}
        </div>
        <div id="qrStatus" className="text-muted mt-2" style={{ fontSize: 13 }}>
          {status}
        </div>
        {error != null && (
          <div style={{ textAlign: "left", marginTop: 8 }}>
            <Notice tone="warning" id="qrError">
              {error}
            </Notice>
          </div>
        )}
        <div style={{ marginTop: 16 }}>
          <button type="button" className="btn btn-primary" id="dl" onClick={download} disabled={!qr?.model} title={qr?.model ? undefined : "Enter something to encode first"}>
            Download PNG
          </button>
        </div>
      </div>
    </div>
  );
}
