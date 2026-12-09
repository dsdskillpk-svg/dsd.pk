"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, ClipboardCheck, Globe2, Search, SlidersHorizontal, Waypoints, Zap } from "lucide-react";
import { categories, statuses, type Innovation } from "@/types/innovation";

const icons = {
  "AI & Data": BarChart3, Automation: Zap, "Web Tool": Globe2, "Service Innovation": Waypoints, "Process Improvement": ClipboardCheck,
};

export default function Showcase({ innovations }: { innovations: Innovation[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const query = search.trim().toLocaleLowerCase("th");
  const results = innovations.filter(item =>
    (!category || category === item.category) && (!status || status === item.status) &&
    [item.title, item.description, item.category, ...item.keywords].join(" ").toLocaleLowerCase("th").includes(query)
  );
  function reset() { setSearch(""); setCategory(""); setStatus(""); }

  return <section className="wrap showcase" id="showcase">
    <div className="section-label"><span /> ผลงานของเรา</div>
    <h2>คลังนวัตกรรม</h2>
    <p className="section-description">สำรวจผลงานและทดลองใช้เครื่องมือดิจิทัลจากทีมของเรา</p>
    <div className="filters no-print">
      <label className="search"><Search size={19} /><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="ค้นหาชื่อผลงาน หรือคำสำคัญ..." aria-label="ค้นหานวัตกรรม" /></label>
      <label className="select"><SlidersHorizontal size={16} /><select aria-label="หมวดหมู่" value={category} onChange={event => setCategory(event.target.value)}><option value="">ทุกหมวดหมู่</option>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="select"><select aria-label="สถานะ" value={status} onChange={event => setStatus(event.target.value)}><option value="">ทุกสถานะ</option>{statuses.map(value => <option key={value}>{value}</option>)}</select></label>
    </div>
    <div className="result-line"><span role="status">แสดง <strong>{results.length}</strong> จาก {innovations.length} ผลงาน</span>{(search || category || status) && <button className="reset" onClick={reset}>ล้างตัวกรอง</button>}</div>
    {results.length ? <div className="card-grid">{results.map(item => <InnovationCard key={item.slug} item={item} />)}</div> : <div className="empty">ไม่พบผลงานที่ตรงกับเงื่อนไข</div>}
  </section>;
}

export function InnovationCard({ item }: { item: Innovation }) {
  const Icon = icons[item.category];
  const ready = item.status === statuses[0];
  const href = `/innovations/${item.slug}`;
  const actionLabel = item.demo.kind === "external" ? item.demo.actionLabel : undefined;
  return <article className="innovation-card">
    <div className="card-top"><span className={`tile tile-${categories.indexOf(item.category)}`}><Icon size={25} strokeWidth={1.8} /></span><span className={`status ${ready ? "ready" : "beta"}`}><i />{item.status}</span></div>
    <div className="card-meta">{item.category}{item.year && <><span />พ.ศ. {item.year}</>}</div>
    <h3><Link href={href}>{item.title}</Link></h3>
    <p>{item.description}</p>
    <div className="card-actions"><Link href={href}>ดูรายละเอียด</Link><Link className="try" href={`${href}#demo`}>{actionLabel ?? "ทดลองใช้งาน"} <ArrowRight size={16} /></Link></div>
  </article>;
}
