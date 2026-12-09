"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import type { Demo as DemoConfig } from "@/types/innovation";

const number = new Intl.NumberFormat("th-TH", { maximumFractionDigits: 2 });

export default function Demo({ config }: { config: DemoConfig }) {
  const actionLabel = config.kind === "external" ? config.actionLabel : undefined;
  return <section id="demo" className="demo-panel no-print">
    <div className="demo-title"><span className="stat-icon"><FlaskConical size={23} /></span><h2>{actionLabel ?? "ทดลองใช้งาน"}</h2></div>
    {config.kind === "classifier" && <Classifier config={config} />}
    {config.kind === "calculator" && <Calculator config={config} />}
    {config.kind === "scenario" && <Scenario config={config} />}
    {config.kind === "checklist" && <Checklist config={config} />}
    {config.kind === "external" && <><p>{config.instructions}</p><a className="button solid" href={config.url} target="_blank" rel="noopener noreferrer">{actionLabel ? `${actionLabel} (เปิดแท็บใหม่)` : "เปิดเครื่องมือในแท็บใหม่"} <ArrowUpRight size={16} /></a></>}
  </section>;
}

function Classifier({ config }: { config: Extract<DemoConfig, { kind: "classifier" }> }) {
  const [input, setInput] = useState(config.example);
  const [result, setResult] = useState("");
  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = input.trim().toLocaleLowerCase("th");
    const matches = config.rules.map(rule => ({ label: rule.label, hits: rule.keywords.filter(keyword => value.includes(keyword.toLocaleLowerCase("th"))) }))
      .filter(rule => rule.hits.length).sort((left, right) => right.hits.length - left.hits.length);
    const highest = matches[0]?.hits.length;
    setResult(!value ? "กรุณากรอกข้อความ" : highest ? matches.filter(rule => rule.hits.length === highest).map(rule => `${rule.label} (คำที่พบ: ${rule.hits.join(", ")})`).join(" / ") : "ไม่พบคำที่ตรงกับเกณฑ์ กรุณาตรวจสอบหมวดหมู่ด้วยตนเอง");
  }
  return <form onSubmit={run} className="demo-form">
    <p>กรอกข้อความจำลองเพื่อดูผลการจัดหมวดหมู่ตามคำสำคัญ</p>
    <label>ข้อความแจ้งปัญหา<textarea rows={4} required value={input} onChange={event => { setInput(event.target.value); setResult(""); }} /></label>
    <button className="button solid" type="submit">จัดหมวดหมู่</button>
    <div aria-live="polite">{result && <p className="demo-result">{result}</p>}</div>
  </form>;
}

function Calculator({ config }: { config: Extract<DemoConfig, { kind: "calculator" }> }) {
  const [result, setResult] = useState<number | null>(null);
  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const count = Number(form.get("count"));
    const before = Number(form.get("before"));
    const after = Number(form.get("after"));
    setResult(count * (before - after) / 60);
  }
  return <form onSubmit={run} onChange={() => setResult(null)} className="demo-form">
    <p>ระบุปริมาณงานและเวลาเฉลี่ยต่อรายการเพื่อเปรียบเทียบก่อนและหลังปรับกระบวนการ</p>
    <div className="number-fields">
      <label>รายการต่อเดือน<input type="number" name="count" min="0" max="1000000000" required defaultValue={config.defaults[0]} /></label>
      <label>ก่อนปรับ (นาที)<input type="number" name="before" min="0" max="1000000" step="any" required defaultValue={config.defaults[1]} /></label>
      <label>หลังปรับ (นาที)<input type="number" name="after" min="0" max="1000000" step="any" required defaultValue={config.defaults[2]} /></label>
    </div>
    <button className="button solid" type="submit">คำนวณเวลา</button>
    <div aria-live="polite">{result !== null && <p className="demo-result">{result < 0 ? "ใช้เวลาเพิ่มขึ้น" : "ประหยัดเวลาได้"} {number.format(Math.abs(result))} ชั่วโมงต่อเดือน หรือ {number.format(Math.abs(result) * 12)} ชั่วโมงต่อปี</p>}</div>
  </form>;
}

function Scenario({ config }: { config: Extract<DemoConfig, { kind: "scenario" }> }) {
  const [choice, setChoice] = useState("");
  const option = config.options.find(value => value.label === choice);
  return <div className="demo-form"><label>เลือกสถานการณ์<select value={choice} onChange={event => setChoice(event.target.value)}><option value="">เลือกบริการที่ต้องการจำลอง</option>{config.options.map(value => <option key={value.label}>{value.label}</option>)}</select></label>
    <div aria-live="polite">{option && <ol className="demo-result">{option.steps.map(step => <li key={step}>{step}</li>)}</ol>}</div>
  </div>;
}

function Checklist({ config }: { config: Extract<DemoConfig, { kind: "checklist" }> }) {
  const [checked, setChecked] = useState<string[]>([]);
  return <div className="demo-form"><p>เลือกแต่ละรายการเมื่อดำเนินการเรียบร้อยแล้ว</p>
    {config.items.map(item => <label className="check-item" key={item}><input type="checkbox" checked={checked.includes(item)} onChange={event => setChecked(event.target.checked ? [...checked, item] : checked.filter(value => value !== item))} />{item}</label>)}
    <div className="demo-result"><p role="status">เสร็จแล้ว {checked.length} จาก {config.items.length} รายการ</p><progress aria-label="ความคืบหน้า" value={checked.length} max={config.items.length} /></div>
  </div>;
}
