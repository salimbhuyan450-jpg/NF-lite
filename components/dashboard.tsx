"use client";

import { useState } from "react";
import {
  LayoutDashboard, ReceiptText, Armchair, QrCode, Package, Wallet,
  ChartNoAxesCombined, Settings, Bell, Search, Plus, ArrowUpRight,
  ArrowDownRight, Menu, Utensils, CalendarDays, ChevronDown
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Sales & Billing", icon: ReceiptText },
  { label: "Table Management", icon: Armchair },
  { label: "Digital Menu & QR", icon: QrCode },
  { label: "Inventory", icon: Package },
  { label: "Expenses", icon: Wallet },
  { label: "Reports & Analytics", icon: ChartNoAxesCombined }
];

const stats = [
  { label: "Today's sales", value: "₹12,480", change: "+12.8%", up: true, note: "vs. previous day" },
  { label: "Bills generated", value: "48", change: "+8.2%", up: true, note: "vs. previous day" },
  { label: "Average bill value", value: "₹260", change: "+3.4%", up: true, note: "vs. previous day" },
  { label: "Operating expenses", value: "₹2,150", change: "-4.1%", up: false, note: "vs. previous day" }
];

const recentSales = [
  { id: "NF-1048", time: "02:42 PM", type: "Dine-in · Table 04", amount: "₹540", status: "Paid" },
  { id: "NF-1047", time: "02:26 PM", type: "Takeaway", amount: "₹280", status: "Paid" },
  { id: "NF-1046", time: "02:11 PM", type: "Dine-in · Table 02", amount: "₹390", status: "Paid" },
  { id: "NF-1045", time: "01:54 PM", type: "Takeaway", amount: "₹160", status: "Paid" }
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div style={{ display: "flex", alignItems: "center", gap: 11, padding: "0 8px 32px" }}>
          <div className="brand-mark">NF</div>
          <div className="brand-copy"><div style={{ fontWeight: 800, letterSpacing: "-.5px" }}>NF RESTRO</div><div className="muted" style={{ fontSize: 10, marginTop: 3 }}>LITE MANAGEMENT</div></div>
        </div>
        <div className="nav-caption muted" style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1px", padding: "0 12px 9px" }}>WORKSPACE</div>
        <nav>
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${active === label ? "active" : ""}`} onClick={() => { setActive(label); setMobileOpen(false); }}>
              <Icon size={17} strokeWidth={1.8} /><span className="nav-label">{label}</span>
            </button>
          ))}
        </nav>
        <div style={{ marginTop: "auto" }}>
          <button className={`nav-link ${active === "Settings" ? "active" : ""}`} onClick={() => setActive("Settings")}><Settings size={17}/><span className="nav-label">Settings</span></button>
          <div style={{ borderTop: "1px solid #edf0ed", margin: "18px 4px 14px" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 8px" }}>
            <div style={{ width: 34, height: 34, borderRadius: 12, background: "#eaf4ee", color: "#167653", display: "grid", placeItems: "center" }}><Utensils size={16}/></div>
            <div className="profile-copy"><div style={{ fontSize: 12, fontWeight: 700 }}>Demo Restaurant</div><div className="muted" style={{ fontSize: 10, marginTop: 3 }}>Owner account · Demo</div></div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="mobile-menu action-button" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}><Menu size={17}/></button>
            <div><div style={{ fontWeight: 750, fontSize: 14 }}>Good afternoon 👋</div><div className="muted" style={{ fontSize: 11, marginTop: 3 }}>Here&apos;s what&apos;s happening at your restaurant.</div></div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="action-button" aria-label="Search"><Search size={16}/></button>
            <button className="action-button" aria-label="Notifications"><Bell size={16}/></button>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#dcefe4", color: "#126344", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>DR</div>
          </div>
        </header>

        {mobileOpen && <div style={{ background: "#fff", padding: 12, borderBottom: "1px solid #e8ede9" }}>{navigation.map(({label,icon:Icon}) => <button key={label} className={`nav-link ${active === label ? "active" : ""}`} onClick={() => {setActive(label);setMobileOpen(false);}}><Icon size={17}/>{label}</button>)}</div>}

        <div className="content">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 14, marginBottom: 25 }}>
            <div><div className="muted" style={{ fontSize: 11, marginBottom: 7 }}>TUESDAY, 29 NOVEMBER 2026</div><h1 style={{ fontSize: 25, letterSpacing: "-.8px", margin: 0 }}>{active}</h1><p className="muted" style={{ fontSize: 12, margin: "7px 0 0" }}>{active === "Overview" ? "Your restaurant at a glance." : `${active} workspace preview — module setup is coming next.`}</p></div>
            <div style={{ display: "flex", gap: 9 }}>
              <button className="action-button"><CalendarDays size={15}/> Today <ChevronDown size={13}/></button>
              <button className="action-button primary" onClick={() => setActive("Sales & Billing")}><Plus size={15}/> New sale</button>
            </div>
          </div>

          <div style={{ background: "#fff8e8", border: "1px solid #f4e6c4", color: "#85621a", borderRadius: 11, padding: "10px 13px", fontSize: 11, marginBottom: 19 }}>
            Demo preview: figures and transactions below are sample data, not live restaurant records.
          </div>

          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(185px, 1fr))", gap: 14, marginBottom: 20 }}>
            {stats.map((item) => (
              <div className="panel stat-card" key={item.label}>
                <div className="muted" style={{ fontSize: 11 }}>{item.label}</div>
                <div className="stat-value">{item.value}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 11, fontSize: 10 }}>
                  {item.up ? <ArrowUpRight size={13} color="#168456"/> : <ArrowDownRight size={13} color="#168456"/>}
                  <span style={{ color: "#168456", fontWeight: 700 }}>{item.change}</span><span className="muted">{item.note}</span>
                </div>
              </div>
            ))}
          </section>

          <section style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.5fr) minmax(250px, 1fr)", gap: 16, marginBottom: 18 }}>
            <div className="panel" style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}><div><div className="section-title">Sales overview</div><div className="muted" style={{ fontSize: 10, marginTop: 5 }}>Weekly performance · Demo data</div></div><span className="muted" style={{ fontSize: 10 }}>This week</span></div>
              <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 9, height: 155, paddingTop: 20 }}>
                {[42,65,52,82,61,96,73].map((height,index)=><div key={index} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "end", alignItems: "center", gap: 8 }}><div title={`Day ${index+1}`} style={{ width: "100%", maxWidth: 34, height: `${height}%`, borderRadius: "6px 6px 2px 2px", background: index===5 ? "#167653" : "#dceee4" }} /><span className="muted" style={{ fontSize: 9 }}>{["M","T","W","T","F","S","S"][index]}</span></div>)}
              </div>
            </div>
            <div className="panel" style={{ padding: 20 }}>
              <div className="section-title">Quick actions</div><div className="muted" style={{ fontSize: 10, marginTop: 5, marginBottom: 17 }}>Common tasks for your restaurant</div>
              <div style={{ display: "grid", gap: 9 }}>
                {[["Create a bill",ReceiptText,"Sales & Billing"],["Manage tables",Armchair,"Table Management"],["Update digital menu",QrCode,"Digital Menu & QR"],["Add an expense",Wallet,"Expenses"]].map(([label,Icon,target])=>{const I=Icon as typeof ReceiptText;return <button key={label as string} className="action-button" style={{ justifyContent: "flex-start", padding: 11 }} onClick={()=>setActive(target as string)}><I size={15}/>{label as string}<span style={{ marginLeft: "auto" }}>→</span></button>;})}
              </div>
            </div>
          </section>

          <section className="panel" style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 15 }}><div><div className="section-title">Recent sales</div><div className="muted" style={{ fontSize: 10, marginTop: 5 }}>Latest bills generated · Demo data</div></div><button className="action-button" onClick={()=>setActive("Sales & Billing")}>View sales <ArrowUpRight size={13}/></button></div>
            <div style={{ overflowX: "auto" }}><table style={{ width: "100%", borderCollapse: "collapse", minWidth: 490, textAlign: "left" }}><thead><tr style={{ color: "#829087", fontSize: 10, borderBottom: "1px solid #edf0ed" }}>{["BILL NO.","TIME","ORDER TYPE","AMOUNT","STATUS"].map(x=><th key={x} style={{ padding: "10px 8px", fontWeight: 650 }}>{x}</th>)}</tr></thead><tbody>{recentSales.map(s=><tr key={s.id} style={{ borderBottom: "1px solid #f0f2f0", fontSize: 11 }}><td style={{ padding: "13px 8px", fontWeight: 700 }}>{s.id}</td><td className="muted" style={{ padding: "13px 8px" }}>{s.time}</td><td style={{ padding: "13px 8px" }}>{s.type}</td><td style={{ padding: "13px 8px", fontWeight: 700 }}>{s.amount}</td><td style={{ padding: "13px 8px" }}><span style={{ background: "#eaf5ee", color: "#167653", padding: "5px 9px", borderRadius: 20, fontSize: 9, fontWeight: 700 }}>{s.status}</span></td></tr>)}</tbody></table></div>
          </section>
          <p className="muted" style={{ textAlign: "center", fontSize: 10, marginTop: 22 }}>NF Restro Lite · Foundation preview · Live database and authentication not connected yet</p>
        </div>
      </main>
    </div>
  );
}