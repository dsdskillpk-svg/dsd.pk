import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { organization } from "@/data/organization";
import PrintButton from "./PrintButton";

export function Header() {
  return <header className="topbar no-print"><div className="wrap top-inner">
    <Link className="brand" href="/"><Image className="brand-logo" src={organization.logo} alt="" width={52} height={52} loading="eager" /><span>{organization.name}<small>{organization.englishName}</small></span></Link>
    <nav aria-label="เมนูหลัก"><Link href="/#showcase">คลังนวัตกรรม</Link><Link href="/#contact">ติดต่อเรา</Link></nav>
    <PrintButton />
  </div></header>;
}

export function Footer() {
  return <footer id="contact" className="footer"><div className="wrap footer-inner">
    <div><strong>{organization.name}</strong><p>{organization.englishName}</p></div>
    <div className="contacts">{organization.contacts.map(contact => <a key={contact.href} href={contact.href}>{contact.label}<ArrowUpRight size={15} /><small>{contact.value}</small></a>)}</div>
  </div></footer>;
}
