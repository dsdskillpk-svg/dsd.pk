import { ArrowDown, ArrowUpRight, Boxes, Layers3, UsersRound } from "lucide-react";
import { innovations } from "@/data/innovations";
import { organization } from "@/data/organization";
import { Footer, Header } from "@/components/SiteShell";
import Showcase from "@/components/Showcase";

export default function Home() {
  const stats = [
    { icon: Boxes, value: innovations.length, label: "ผลงานนวัตกรรม" },
    { icon: Layers3, value: new Set(innovations.map(item => item.category)).size, label: "หมวดหมู่ผลงาน" },
    { icon: UsersRound, value: organization.audiences.length, label: "กลุ่มผู้ใช้งาน" },
  ];
  return <>
    <Header />
    <main>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy"><div className="hero-label"><span /> แฟ้มผลงานดิจิทัลของหน่วยงาน</div>
            <h1>Innovation<br /><em>Showcase<span>.</span></em></h1>
            <p>{organization.vision}</p>
            <div className="hero-actions no-print"><a className="button mint" href="#showcase">สำรวจนวัตกรรม <ArrowDown size={17} /></a><a className="hero-link" href="#contact">ติดต่อหน่วยงาน <ArrowUpRight size={16} /></a></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-outer" /><div className="orbit orbit-mid" /><div className="orbit orbit-inner" />
            <div className="art-cross art-x" /><div className="art-cross art-y" />
            <div className="art-core"><Boxes strokeWidth={1.05} /></div>
            <div className="satellite satellite-one"><Layers3 size={22} /></div><div className="satellite satellite-two"><UsersRound size={20} /></div><div className="satellite satellite-three"><Boxes size={17} /></div>
            <span className="spark spark-one" /><span className="spark spark-two" /><span className="spark spark-three" />
          </div>
        </div>
      </section>
      <div className="wrap stats">{stats.map(({ icon: Icon, value, label }) => <div className="stat" key={label}><span className="stat-icon"><Icon size={22} /></span><div><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div></div>)}</div>
      <Showcase innovations={innovations} />
    </main>
    <Footer />
  </>;
}
