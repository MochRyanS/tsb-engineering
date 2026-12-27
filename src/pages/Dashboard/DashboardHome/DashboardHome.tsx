import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ClipboardList, Sparkles, HardHat, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useWorkOrders } from "../../../hooks/useWorkOrders";
import { useAuth } from "../../../hooks/useAuth";
import WorkOrderTable from "../../../components/dashboard/WorkOrderTable/WorkOrderTable";
import MonthlyChart, { type MonthlyPoint } from "../../../components/charts/MonthlyChart";
import DivisionChart, { type DivisionPoint } from "../../../components/charts/DivisionChart";
import StatusChart, { type StatusPoint } from "../../../components/charts/StatusChart";
import PriorityChart, { type PriorityPoint } from "../../../components/charts/PriorityChart";
import { DIVISIONS, PRIORITIES } from "../../../utils/constants";
import { woStatusGroup, isHistoryStatus, statusMetaOf, priorityMetaOf, normalizeStatusKey } from "../../../services/workOrderService";
import styles from "./DashboardHome.module.css";

interface StatDef { key: string; label: string; icon: LucideIcon; tone: "dark" | "info" | "warn" | "ok" | "danger"; }

/* REVISI 15: label kartu statistik Bahasa Indonesia. */
const STATS: StatDef[] = [
  { key: "total", label: "Total Work Order", icon: ClipboardList, tone: "dark" },
  { key: "new", label: "Permintaan Baru", icon: Sparkles, tone: "info" },
  { key: "progress", label: "Sedang Dikerjakan", icon: HardHat, tone: "warn" },
  { key: "completed", label: "Selesai", icon: CheckCircle2, tone: "ok" },
  { key: "urgent", label: "Prioritas Tinggi", icon: AlertTriangle, tone: "danger" },
];

export default function DashboardHome() {
  const { workOrders, loading } = useWorkOrders();
  const { user } = useAuth();

  /* REVISI 13: akun divisi (contoh: "civil") hanya melihat work order
     divisinya sendiri di seluruh dashboard ini; akun Admin melihat semua. */
  const scoped = useMemo(
    () =>
      user?.division
        ? workOrders.filter((w) => normalizeStatusKey(w.division) === normalizeStatusKey(user.division))
        : workOrders,
    [workOrders, user]
  );

  /* REVISI 12: kartu dihitung per KELOMPOK status (lihat woStatusGroup di
     workOrderService) — tahan terhadap varian penulisan lama, dan kartu
     IN PROGRESS kini mencakup semua WO yang sedang ditangani (Assigned /
     In Progress / Waiting Material / Quality Check), selaras dengan tahap
     "Diproses" di halaman Tracking. */
  const counts = useMemo(() => ({
    total: scoped.length,
    new: scoped.filter((w) => woStatusGroup(w.status) === "baru").length,
    progress: scoped.filter((w) => woStatusGroup(w.status) === "progress").length,
    completed: scoped.filter((w) => isHistoryStatus(w.status) && normalizeStatusKey(w.status) !== "cancelled" && normalizeStatusKey(w.status) !== "canceled" && normalizeStatusKey(w.status) !== "dibatalkan").length,
    urgent: scoped.filter((w) => normalizeStatusKey(w.priority) === "high" && !isHistoryStatus(w.status)).length,
  }), [scoped]);

  const trend = useMemo(() => {
    const now = new Date();
    const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const thisM = key(now);
    const lastM = key(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const t = scoped.filter((w) => w.createdAt.slice(0, 7) === thisM).length;
    const l = scoped.filter((w) => w.createdAt.slice(0, 7) === lastM).length;
    if (l === 0) return t > 0 ? "+100%" : "—";
    const pct = ((t - l) / l) * 100;
    return `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`;
  }, [scoped]);

  const monthly: MonthlyPoint[] = useMemo(() => {
    const now = new Date();
    const months: MonthlyPoint[] = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({ month: d.toLocaleDateString("id-ID", { month: "short", year: "2-digit" }), total: 0, completed: 0 });
    }
    const idx = new Map(months.map((m, i) => [m.month, i]));
    for (const wo of scoped) {
      const m = new Date(wo.createdAt).toLocaleDateString("id-ID", { month: "short", year: "2-digit" });
      const i = idx.get(m);
      if (i !== undefined) { months[i].total++; if (isHistoryStatus(wo.status)) months[i].completed++; }
    }
    return months;
  }, [scoped]);

  /* REVISI 13: akun divisi hanya melihat batang divisinya sendiri. */
  const byDivision: DivisionPoint[] = useMemo(
    () =>
      DIVISIONS.filter((d) => !user?.division || d === user.division).map((d) => ({
        division: d,
        total: scoped.filter((w) => w.division === d).length,
      })),
    [scoped, user]
  );
  /* REVISI 12: donut STATUS dikelompokkan per label ternormalisasi
     ("On Progress" → "In Progress", "Done"/"Selesai" → "Completed", dst.)
     supaya varian penulisan lama tetap terhitung. */
  const byStatus: StatusPoint[] = useMemo(() => {
    const map = new Map<string, number>();
    for (const w of scoped) {
      const label = statusMetaOf(w.status).label;
      map.set(label, (map.get(label) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .filter((p) => p.value > 0);
  }, [scoped]);
  const byPriority: PriorityPoint[] = useMemo(
    () => PRIORITIES.map((p) => ({ priority: p, total: scoped.filter((w) => w.priority === p).length })),
    [scoped]
  );

  const recent = useMemo(() => scoped.slice(0, 5), [scoped]);

  if (loading) {
    return (
      <div className={styles.skeletonPage}>
        <div className={styles.skStats}>{Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton" style={{ height: 110 }} />)}</div>
        <div className="skeleton" style={{ height: 300 }} />
      </div>
    );
  }

    return (
      <div className={styles.page}>
        {user?.division && (
          <p className={styles.scopeNote}>
            Anda masuk sebagai akun divisi <strong>{user.division.toUpperCase()}</strong> — seluruh angka dan grafik di
            dashboard ini hanya menghitung work order divisi {user.division.toUpperCase()}.
          </p>
        )}
        <div className={styles.statsRow}>
        {STATS.map((s, i) => (
          <motion.div key={s.key} className={[styles.statCard, styles[s.tone]].join(" ")}
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07, duration: 0.4 }}>
            <div className={styles.statTop}>
              <span className={styles.statLabel}>{s.label}</span>
              <s.icon size={18} className={styles.statIcon} />
            </div>
            <div className={styles.statValue}>{counts[s.key as keyof typeof counts]}</div>
            {s.key === "total" && <span className={styles.statTrend}>{trend} vs bulan lalu</span>}
            {s.key !== "total" && <span className={styles.statTrend}>dari {counts.total} total WO</span>}
          </motion.div>
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <motion.section className={[styles.panel, styles.span8].join(" ")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <header className={styles.panelHead}><h3>TREN WORK ORDER — 12 BULAN</h3></header>
          <MonthlyChart data={monthly} />
        </motion.section>
        <motion.section className={[styles.panel, styles.span4].join(" ")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>
          <header className={styles.panelHead}><h3>STATUS</h3></header>
          <StatusChart data={byStatus} />
        </motion.section>
        <motion.section className={[styles.panel, styles.span6].join(" ")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}>
          <header className={styles.panelHead}><h3>PER DIVISI</h3></header>
          <DivisionChart data={byDivision} />
        </motion.section>
        <motion.section className={[styles.panel, styles.span6].join(" ")} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <header className={styles.panelHead}><h3>DISTRIBUSI PRIORITAS</h3></header>
          <PriorityChart data={byPriority} />
        </motion.section>
      </div>

      <motion.section className={styles.panel} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.46 }}>
        <header className={styles.panelHead}>
          <h3>WORK ORDER TERBARU</h3>
          <Link to="/dashboard/work-orders" className={styles.seeAll}>Lihat semua<ArrowRight size={14} /></Link>
        </header>        <WorkOrderTable orders={recent} compact />
      </motion.section>
    </div>
  );
}