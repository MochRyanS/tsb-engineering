import React from "react";
import { Link } from "react-router-dom";
import { HardHat, MapPin, Phone, Clock } from "lucide-react";
import styles from "./Footer.module.css";

/* REVISI 15: label footer Bahasa Indonesia (Facilities dihapus
   dari tautan cepat karena halamannya sudah tidak ada). */
const QUICK = [
    { to: "/", label: "Beranda" },
    { to: "/divisions", label: "Divisi" },
    { to: "/work-order", label: "Work Order" },
    { to: "/tracking", label: "Pelacakan" },
];
const ENGINEERING = ["Electrical", "Mechanical", "Civil", "Plumbing"];

export default function Footer() {
    const quickLinks = QUICK.map((l) => React.createElement(Link, { key: l.to, to: l.to }, l.label));
    const engineeringLinks = ENGINEERING.map((d) => React.createElement(Link, { key: d, to: "/divisions" }, d));

    return React.createElement(
        "footer",
        { className: styles.footer },
        React.createElement(
            "div",
            { className: styles.grid },
            React.createElement(
                "div",
                { className: styles.brandCol },
                React.createElement(
                    "div",
                    { className: styles.brand },
                    React.createElement("span", { className: styles.mark }, React.createElement(HardHat, { size: 18 })),
                    React.createElement(
                        "span",
                        null,
                        React.createElement("strong", null, "DEPARTEMEN ENGINEERING"),
                        React.createElement("small", null, "TAMAN SAFARI BOGOR")
                    )
                ),
                React.createElement("p", { className: styles.tagline }, "“Menjaga Setiap Pengalaman Tetap Aman, Nyaman & Berjalan.”"),
                React.createElement(
                    "ul",
                    { className: styles.contact },
                    React.createElement(
                        "li",
                        null,
                        React.createElement(MapPin, { size: 14 }),
                        "Jl. Raya Puncak No. 601, Cisarua, Bogor"
                    ),
                    React.createElement(
                        "li",
                        null,
                        React.createElement(Phone, { size: 14 }),
                        "Ext. 350 — Kantor Engineering"
                    ),
                    React.createElement(
                        "li",
                        null,
                        React.createElement(Clock, { size: 14 }),
                        "Siaga 24/7 untuk kondisi darurat"
                    )
                )
            ),
            React.createElement(
                "nav",
                { className: styles.col, "aria-label": "Tautan cepat" },
                React.createElement("h4", null, "TAUTAN CEPAT"),
                ...quickLinks
            ),
            React.createElement(
                "nav",
                { className: styles.col, "aria-label": "Divisi engineering" },
                React.createElement("h4", null, "ENGINEERING"),
                ...engineeringLinks
            ),
            React.createElement(
                "div",
                { className: styles.col },
                React.createElement("h4", null, "PORTAL INTERNAL"),
                React.createElement(
                    "p",
                    { className: styles.note },
                    "Ajukan permintaan perbaikan, pantau status, dan kelola pekerjaan maintenance dalam satu sistem."
                ),
                React.createElement(
                    Link,
                    { to: "/login", className: styles.loginLink },
                    "Login Staf"
                )
            )
        ),
        React.createElement(
            "div",
            { className: styles.bottom },
                    React.createElement("span", null, "© 2026 Departemen Engineering — Taman Safari Bogor"),
                    React.createElement("span", { className: styles.version }, "SISTEM INTERNAL v1.0")
        )
    );
}