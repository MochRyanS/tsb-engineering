import type { WorkOrderStatus } from "../../../types";
import { statusMetaOf } from "../../../services/workOrderService";
import styles from "../badge.module.css";

const CLASS: Record<WorkOrderStatus, string> = {
    New: styles.stNew, Verified: styles.stVerified, Assigned: styles.stAssigned, "In Progress": styles.stProgress,
    "Quality Check": styles.stQC, Completed: styles.stCompleted, Cancelled: styles.stCancelled,
};

/* REVISI 15: label badge status memakai statusMetaOf (Bahasa Indonesia),
   kelas warna tetap dari peta lama; status varian (Done/On Progress)
   jatuh ke kelas netral. */
export default function StatusBadge({ status }: { status: WorkOrderStatus }) {
    const meta = statusMetaOf(status);
    const cls = CLASS[status] ?? styles.stQC;
    return <span className={[styles.badge, cls].join(" ")}><span className={styles.dot} />{meta.label}</span>;
}
