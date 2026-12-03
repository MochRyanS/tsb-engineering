import type { AppUser } from "../types";

export const mockUsers: AppUser[] = [
    {
        id: "u1",
        username: "Admin_engineering",
        password: "admin.TSI1",
        name: "Admin Engineering",
        role: "Admin",
        division: null,
        email: "admin_enggineering@tamansafari.co.id",
        lastLogin: "2026-01-14T08:02:00",
    },
    {
        id: "u2",
        username: "USERNAME_TEKNISI_ANDA",
        password: "PASSWORD_TEKNISI_ANDA",
        name: "Budi Santoso",
        role: "Technician",
        division: "Electrical",
        email: "budi.santoso@tamansafari.co.id",
        lastLogin: "2026-01-14T07:15:00",
    },
    {
        id: "u3",
        username: "supervisor",
        password: "super123",
        name: "Sri Wahyuni",
        role: "Supervisor",
        division: null,
        email: "sri.wahyuni@tamansafari.co.id",
        lastLogin: "2026-01-13T16:40:00",
    },
    /* REVISI 13: AKUN DASHBOARD PER DIVISI — tiap divisi login dengan akunnya
       sendiri dan hanya melihat work order divisinya di dashboard & halaman
       Work Orders. Akun Admin tetap melihat semua divisi. Password bisa
       diganti bebas di file ini. */
    {
        id: "u4",
        username: "civil",
        password: "civil123",
        name: "Supervisor Civil",
        role: "Supervisor",
        division: "Civil",
        email: "civil@tamansafari.co.id",
        lastLogin: "2026-01-13T16:40:00",
    },
    {
        id: "u5",
        username: "electrical",
        password: "electrical123",
        name: "Supervisor Electrical",
        role: "Supervisor",
        division: "Electrical",
        email: "electrical@tamansafari.co.id",
        lastLogin: "2026-01-13T16:40:00",
    },
    {
        id: "u6",
        username: "mechanical",
        password: "mechanical123",
        name: "Supervisor Mechanical",
        role: "Supervisor",
        division: "Mechanical",
        email: "mechanical@tamansafari.co.id",
        lastLogin: "2026-01-13T16:40:00",
    },
    {
        id: "u7",
        username: "plumbing",
        password: "plumbing123",
        name: "Supervisor Plumbing",
        role: "Supervisor",
        division: "Plumbing",
        email: "plumbing@tamansafari.co.id",
        lastLogin: "2026-01-13T16:40:00",
    },
];