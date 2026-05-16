import Image from "next/image";

const experiences = [
  {
    role: "Programmer",
    company: "PSS Group",
    period: "2024 - Present",
    summary:
      "พัฒนา API และ Windows Application ด้วย C# และ .NET Framework พร้อมดูแลการใช้งานฐานข้อมูล SQL Server และ PostgreSQL",
    stack: ["C#", ".NET Framework", "SQL Server", "PostgreSQL", "API"],
  },
  {
    role: "Web Developer",
    company: "Soft Square Group",
    period: "2023",
    summary:
      "พัฒนาเว็บไซต์ให้บริษัทจาก template ที่ได้รับผิดชอบ โดยใช้ Angular, TypeScript, HTML, CSS, C# และ PostgreSQL",
    stack: ["Angular", "TypeScript", "HTML", "CSS", "C#", "PostgreSQL"],
  },
];

const skills = [
  "C#",
  ".NET Framework",
  "API Development",
  "SQL Server",
  "PostgreSQL",
  "Angular Framework",
  "TypeScript",
  "HTML",
  "CSS",
  "Windows Application",
];

const highlights = [
  ["2024", "เริ่มงาน Programmer ที่ PSS Group"],
  ["2020-2024", "Information Technology, RMUTT"],
  ["Full Stack", "ทำงานได้ทั้ง UI, Backend และ Database"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5ef] text-[#171412]">
      <section className="relative isolate px-6 py-6 sm:px-10 lg:px-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_12%,rgba(75,112,92,0.22),transparent_28%),radial-gradient(circle_at_84%_18%,rgba(211,91,77,0.16),transparent_24%),linear-gradient(135deg,#f7f5ef_0%,#eef2ed_50%,#f4ece2_100%)]" />
        <nav className="mx-auto flex max-w-6xl items-center justify-between border-b border-[#171412]/10 pb-5">
          <a href="#top" className="text-sm font-semibold uppercase tracking-[0.18em]">
            Phatthana
          </a>
          <div className="hidden items-center gap-7 text-sm text-[#514943] sm:flex">
            <a className="transition hover:text-[#171412]" href="#experience">
              Experience
            </a>
            <a className="transition hover:text-[#171412]" href="#skills">
              Skills
            </a>
            <a className="transition hover:text-[#171412]" href="#contact">
              Contact
            </a>
          </div>
        </nav>

        <div
          id="top"
          className="mx-auto grid max-w-6xl gap-12 pb-20 pt-16 sm:pt-20 lg:min-h-[720px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24"
        >
          <div>
            <p className="mb-5 inline-flex rounded-full border border-[#4b705c]/25 bg-white/50 px-4 py-2 text-sm font-medium text-[#4b705c] shadow-sm backdrop-blur">
              Programmer / Web Developer
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] text-[#171412] sm:text-6xl lg:text-7xl">
              Phatthana Ratthanawan
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#5b534c]">
              โปรแกรมเมอร์ที่ทำงานกับ C#, .NET Framework, Windows Application,
              API และฐานข้อมูล พร้อมประสบการณ์พัฒนาเว็บไซต์ด้วย Angular,
              TypeScript, HTML และ CSS
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#experience"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#171412] px-6 text-sm font-semibold text-white transition hover:bg-[#3b342f]"
              >
                ดูประสบการณ์
              </a>
              <a
                href="mailto:ratthanawan.p@gmail.com"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#171412]/15 bg-white/55 px-6 text-sm font-semibold text-[#171412] transition hover:border-[#171412]/35 hover:bg-white"
              >
                ติดต่อทางอีเมล
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 bg-[#2f3d47] shadow-2xl shadow-[#4b705c]/20">
              <Image
                src="/profile.jpg"
                alt="Portrait of Phatthana Ratthanawan"
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover object-[50%_18%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,20,18,0)_38%,rgba(23,20,18,0.82)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <div className="mb-4 flex flex-wrap gap-2">
                  {highlights.map(([value]) => (
                    <span
                      key={value}
                      className="rounded-full bg-white/16 px-3 py-1 text-xs font-semibold backdrop-blur"
                    >
                      {value}
                    </span>
                  ))}
                </div>
                <div className="rounded-3xl border border-white/40 bg-white/70 p-5 text-[#171412] shadow-xl backdrop-blur-md">
                  <p className="text-sm font-semibold text-[#d35b4d]">Current focus</p>
                  <p className="mt-2 text-2xl font-semibold leading-tight">
                    Building reliable business software with clean code and practical UI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="bg-white px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-lg font-semibold uppercase tracking-[0.18em] text-[#d35b4d]">
                Work Experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-[#171412] sm:text-4xl">
                ประสบการณ์พัฒนาโปรแกรมและเว็บไซต์
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[#645b54]">
              ทำงานตั้งแต่ backend, API, Windows Application, database ไปจนถึงการพัฒนา UI บนเว็บ
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.role}`}
                className="rounded-2xl border border-[#171412]/10 bg-[#faf8f3] p-6 transition hover:-translate-y-1 hover:border-[#4b705c]/35 hover:shadow-xl hover:shadow-[#171412]/5"
              >
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#4b705c]">
                    {experience.period}
                  </span>
                  <span className="text-sm font-medium text-[#a59b91]">{experience.company}</span>
                </div>
                <h3 className="text-2xl font-semibold text-[#171412]">{experience.role}</h3>
                <p className="mt-4 min-h-28 text-base leading-7 text-[#645b54]">
                  {experience.summary}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {experience.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#171412]/10 bg-white px-3 py-1 text-xs font-medium text-[#514943]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-lg font-semibold uppercase tracking-[0.18em] text-[#4b705c]">
              Skills
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-[#171412] sm:text-4xl">
              เทคโนโลยีที่ใช้ทำงาน
            </h2>
            <p className="mt-5 text-base leading-7 text-[#645b54]">
              พื้นฐานสาย Information Technology จาก Rajamangala University of Technology Thanyaburi
              ปี 2020-2024
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {skills.map((skill) => (
              <div
                key={skill}
                className="flex min-h-20 items-center justify-between rounded-2xl border border-[#171412]/10 bg-white/70 px-5"
              >
                <span className="font-medium text-[#171412]">{skill}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#d35b4d]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#171412] px-6 py-20 text-white sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-lg font-semibold uppercase tracking-[0.18em] text-[#eeb960]">
              Contact
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-5xl">
              พร้อมร่วมงานด้าน Programmer และ Web Developer
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
              ติดต่อได้ทางอีเมลหรือโทรศัพท์สำหรับรายละเอียดงาน โอกาสร่วมงาน และโปรเจกต์ใหม่
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href="mailto:ratthanawan.p@gmail.com"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#171412] transition hover:bg-[#eeb960]"
            >
              ratthanawan.p@gmail.com
            </a>
            <a
              href="tel:+66987755601"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-white/40"
            >
              098-775-5601
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
