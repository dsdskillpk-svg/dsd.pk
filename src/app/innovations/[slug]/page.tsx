import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Demo from "@/components/Demo";
import { Footer, Header } from "@/components/SiteShell";
import { innovations } from "@/data/innovations";
import { organization } from "@/data/organization";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return innovations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = innovations.find(innovation => innovation.slug === slug);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function InnovationPage({ params }: Props) {
  const { slug } = await params;
  const item = innovations.find(innovation => innovation.slug === slug);
  if (!item) notFound();
  const actionLabel = item.demo.kind === "external" ? item.demo.actionLabel : undefined;
  return <>
    <Header />
    <main>
      <section className="detail-hero"><div className="wrap">
        <Link className="back no-print" href="/#showcase"><ArrowLeft size={17} /> คลังนวัตกรรม</Link>
        <p className="print-only">{organization.name}</p>
        <div className="detail-meta">{item.category} · {item.status}{item.year && ` · พ.ศ. ${item.year}`}</div>
        <h1>{item.title}</h1><p>{item.description}</p>
        <a className="button mint no-print" href="#demo">{actionLabel ?? "ทดลองใช้งาน"}</a>
      </div></section>
      <div className="wrap detail-body">
        <article className="detail-panel"><h2>เกี่ยวกับนวัตกรรม</h2><dl>
          <dt>ที่มาและปัญหา</dt><dd>{item.problem}</dd>
          <dt>กลุ่มเป้าหมาย</dt><dd>{item.audience}</dd>
          <dt>ผลลัพธ์และคุณค่า</dt><dd>{item.outcome}</dd>
          {item.team && <><dt>ทีมรับผิดชอบ</dt><dd>{item.team}</dd></>}
          <dt>เทคโนโลยีที่ใช้</dt><dd className="tech">{item.technologies.map(technology => <span key={technology}>{technology}</span>)}</dd>
          <dt>คู่มือและลิงก์ที่เกี่ยวข้อง</dt>
          <dd>
            {item.resources?.map(resource => <div key={resource.href}><a href={resource.href}>{resource.label}</a></div>)}
            <a className="no-print" href="#demo">{actionLabel ?? "วิธีใช้และพื้นที่ทดลอง"}</a>
            <span className="print-only">{actionLabel ? `ดูวิธี${actionLabel}บนเว็บไซต์` : "ดูวิธีใช้ในส่วนทดลองใช้งานบนเว็บไซต์"}</span>
          </dd>
        </dl></article>
        <Demo config={item.demo} />
      </div>
    </main>
    <Footer />
  </>;
}
