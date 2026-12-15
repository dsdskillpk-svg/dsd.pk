import type { Innovation } from "@/types/innovation";

// เพิ่มผลงานในอาร์เรย์นี้ โดยกำหนด slug ภาษาอังกฤษให้ไม่ซ้ำกัน
// ปีใช้ พ.ศ. และเลือก demo.kind ให้ตรงกับข้อมูลเดโมใน types/innovation.ts
export const innovations: Innovation[] = [
  {
    slug: "training-registration", title: "ระบบสมัครฝึกอบรม", category: "Service Innovation", status: "พร้อมใช้งาน",
    description: "เปิดระบบสมัครเข้าร่วมการฝึกอบรมผ่าน Google Apps Script",
    problem: "ผู้สนใจฝึกอบรมต้องมีช่องทางออนไลน์สำหรับเข้าถึงแบบสมัคร",
    audience: "ผู้สนใจสมัครเข้าร่วมการฝึกอบรม",
    outcome: "เข้าถึงหน้าสมัครฝึกอบรมได้จากคลังนวัตกรรม",
    technologies: ["Google Apps Script"], keywords: ["สมัคร", "ลงทะเบียน", "ฝึกอบรม", "อบรม", "หลักสูตร"],
    demo: {
      kind: "external",
      actionLabel: "สมัครฝึกอบรม",
      url: "https://script.google.com/macros/s/AKfycbwnHcfW18QFMD9jpAHBE9zPH3jnVqWpNwVJrMBeYYwFZRE1CI6Jpd__oe3CndA63KGx/exec",
      instructions: "เปิดระบบในแท็บใหม่ แล้วทำตามขั้นตอนบนหน้าเว็บเมื่อพร้อมสมัครฝึกอบรม",
    },
  },
  {
    slug: "skill-standard-testing", title: "ระบบทดสอบมาตรฐานฝีมือแรงงาน", category: "Service Innovation", status: "พร้อมใช้งาน",
    description: "เข้าถึงบริการทดสอบมาตรฐานฝีมือแรงงานผ่านระบบออนไลน์",
    problem: "ผู้สนใจเข้ารับการทดสอบต้องมีช่องทางออนไลน์สำหรับเข้าถึงระบบ",
    audience: "ผู้สนใจเข้ารับการทดสอบมาตรฐานฝีมือแรงงาน",
    outcome: "เปิดระบบทดสอบมาตรฐานฝีมือแรงงานได้จากคลังนวัตกรรม",
    technologies: ["Google Apps Script"], keywords: ["ทดสอบ", "มาตรฐานฝีมือแรงงาน", "แรงงาน"],
    demo: {
      kind: "external",
      actionLabel: "เข้าระบบทดสอบ",
      url: "https://script.google.com/macros/s/AKfycbzEBIV7610RtuT9jFI_EAwP0b3uq3plDK2fNykGkoMnmhQACE3AOZ6ubCEBmGYjiyBY/exec",
      instructions: "เปิดระบบในแท็บใหม่ แล้วดูรายละเอียดและทำตามขั้นตอนที่ระบุบนหน้าเว็บ",
    },
  },
  {
    slug: "queue-booking", title: "ระบบจองคิวออนไลน์", category: "Service Innovation", status: "พร้อมใช้งาน",
    description: "จองคิวรับบริการของสถาบันพัฒนาฝีมือแรงงาน 36 ประจวบคีรีขันธ์ผ่านระบบออนไลน์",
    problem: "ผู้รับบริการต้องการช่องทางจองคิวล่วงหน้า",
    audience: "ประชาชนที่ต้องการติดต่อขอรับบริการจากสถาบัน",
    outcome: "ผู้รับบริการเข้าถึงระบบจองคิวได้จากคลังนวัตกรรม",
    technologies: ["Google Apps Script"], keywords: ["จองคิว", "นัดหมาย", "รับบริการ"],
    demo: {
      kind: "external",
      actionLabel: "จองคิวออนไลน์",
      url: "https://script.google.com/macros/s/AKfycbxDYS16fr0JviQiJlfpj6bjFY8qB15mTl8kkEqHw4JlRqRDXRb7AFtZf29VMmXx199y/exec",
      instructions: "เปิดระบบจองคิวในแท็บใหม่ แล้วทำตามขั้นตอนบนหน้าเว็บ",
    },
  },
];
