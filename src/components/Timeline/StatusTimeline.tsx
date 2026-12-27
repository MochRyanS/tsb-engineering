import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Inbox, Wrench, Activity, FileText, Loader, Save } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { WorkOrder } from "../../types";
import { formatDate } from "../../utils/format";
import { normalizeStatusKey, statusMetaOf, type ExecutionInput } from "../../services/workOrderService";
import styles from "./StatusTimeline.module.css";

/* REVISI 14: STATUS TIMELINE disederhanakan menjadi 4 baris —
   Terima Work Order → Pengerjaan (oleh siapa + tanggal) → Status
   (Proses / Closed / Pending) → Deskripsi — menggantikan stepper
   6-langkah lama (Submitted…Completed) supaya status timeline
   tidak panjang. Form pembaruan hanya tampil bila halaman
   menyediakan callback onUpdate (halaman detail dashboard). */

const CHOICES: ExecutionInput["choice"][] = ["proses", "closed", "pending"];
const CHOICE_LABEL: Record<ExecutionInput["choice"], string> = {
    proses: "Proses",
    closed: "Closed",
    pending: "Pending",
};

/* Label ramah untuk baris Status: tiga pilihan user dipetakan ke
   status engine (Proses=In Progress, Closed=Completed,
   Pending=Waiting Material); data lama tetap terbaca. */
function friendlyLabel(status: string): string {
    const k = normalizeStatusKey(status);
    if (["completed", "done", "selesai"].includes(k)) return "Closed";
    if (k === "waiting material") return "Pending";
    if (["in progress", "on progress", "assigned"].includes(k)) return "Proses";
    if (["new", "submitted", "waiting for verification", "verified"].includes(k)) return "Belum diproses";
    if (["cancelled", "canceled", "dibatalkan"].includes(k)) return "Dibatalkan";
    return statusMetaOf(status).label;
}

function defaultChoice(status: string): ExecutionInput["choice"] {
    const k = normalizeStatusKey(status);
    if (["completed", "done", "selesai"].includes(k)) return "closed";
    if (k === "waiting material") return "pending";
    return "proses";
}

interface Row { icon: LucideIcon; title: string; value: string; done: boolean; }

export default function StatusTimeline({ wo, onUpdate }: { wo: WorkOrder; onUpdate?: (input: ExecutionInput) => Promise<void> }) {
    const [pic, setPic] = useState(wo.pic ?? "");
    const [tanggal, setTanggal] = useState((wo.startedAt ?? new Date().toISOString()).slice(0, 10));
    const [choice, setChoice] = useState<ExecutionInput["choice"]>(defaultChoice(wo.status));
    const [deskripsi, setDeskripsi] = useState("");
    const [saving, setSaving] = useState(false);

    const friendly = friendlyLabel(wo.status);
    const lastNote = wo.notes.length > 0 ? wo.notes[wo.notes.length - 1] : wo.description;

    const rows: Row[] = [
        { icon: Inbox, title: "Terima Work Order", value: `${formatDate(wo.createdAt)} · pelapor ${wo.requesterName}`, done: true },
        { icon: Wrench, title: "Pengerjaan oleh", value: wo.pic ? `${wo.pic}${wo.startedAt ? ` · ${formatDate(wo.startedAt)}` : ""}` : "Belum ditugaskan", done: Boolean(wo.pic) },
        { icon: Activity, title: "Status", value: friendly, done: !["Belum diproses", "Dibatalkan"].includes(friendly) },
        { icon: FileText, title: "Deskripsi", value: lastNote || "—", done: Boolean(lastNote) },
    ];

    const submit = async () => {
        if (!onUpdate || !pic.trim() || !tanggal) return;
        setSaving(true);
        try { await onUpdate({ pic: pic.trim(), tanggal, choice, deskripsi }); }
        finally { setSaving(false); }
    };

    return (
        <div className={styles.wrap}>
            {rows.map((r, i) => (
                <motion.div
                    key={r.title} className={styles.step}
                    initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07, duration: 0.35 }}
                >
                    <span className={[styles.node, r.done ? styles.done : styles.nodePend].join(" ")}>
                        {r.done ? <Check size={13} strokeWidth={3} /> : <r.icon size={13} strokeWidth={2.5} />}
                    </span>
                    <div className={styles.labels}>
                        <span className={[styles.title, r.done ? styles.titleOn : ""].join(" ")}>{r.title}</span>
                        <span className={styles.value}>{r.value}</span>
                    </div>
                    {i < rows.length - 1 && <span className={styles.line} aria-hidden="true" />}
                </motion.div>
            ))}
            {wo.status === "Cancelled" && (
                <div className={styles.cancelledNote}>
                    <Loader size={13} />Work order ini dibatalkan dan tidak akan diproses.
                </div>
            )}

            {onUpdate && (
                <div className={styles.form}>
                    <h4 className={styles.formTitle}>PERBARUI PENGERJAAN & STATUS</h4>
                    <label className={styles.field}>
                        <span className={styles.label}>Pengerjaan oleh (siapa)</span>
                        <input className={styles.input} value={pic} onChange={(e) => setPic(e.target.value)} placeholder="Nama teknisi / pic" />
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>Tanggal pengerjaan</span>
                        <input className={styles.input} type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
                    </label>
                    <div className={styles.field}>
                        <span className={styles.label}>Pilihan status</span>
                        <div className={styles.chips}>
                            {CHOICES.map((c) => (
                                <button key={c} type="button"
                                    className={[styles.chip, choice === c ? styles.chipOn : ""].join(" ")}
                                    onClick={() => setChoice(c)}>
                                    {CHOICE_LABEL[c]}
                                </button>
                            ))}
                        </div>
                    </div>
                    <label className={styles.field}>
                        <span className={styles.label}>Deskripsi</span>
                        <textarea className={styles.textarea} rows={3} value={deskripsi}
                            onChange={(e) => setDeskripsi(e.target.value)}
                            placeholder="Keterangan hasil pekerjaan / alasan penundaan…" />
                    </label>
                    <button type="button" className={styles.saveBtn}
                        disabled={!pic.trim() || !tanggal || saving}
                        onClick={() => void submit()}>
                        <Save size={14} />{saving ? "MENYIMPAN…" : "SIMPAN STATUS"}
                    </button>
                </div>
            )}
        </div>
    );
}
