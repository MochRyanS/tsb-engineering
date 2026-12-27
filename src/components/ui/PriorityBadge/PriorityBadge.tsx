import type { Priority } from "../../../types";
import { priorityMetaOf } from "../../../services/workOrderService";
import styles from "../badge.module.css";

const CLASS: Record<Priority, string> = {
    Low: styles.prLow, Mid: styles.prMid, High: styles.prHigh,
};

/* REVISI 15: label prioritas memakai priorityMetaOf (Bahasa Indonesia). */
export default function PriorityBadge({ priority }: { priority: Priority }) {
    const meta = priorityMetaOf(priority);
    const cls = CLASS[priority] ?? styles.prLow;
    return <span className={[styles.badge, cls].join(" ")}><span className={styles.dot} />{meta.label}</span>;
}
