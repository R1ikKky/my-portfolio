import { BookOpenText, BriefcaseBusiness, Database, FileSpreadsheet, MessagesSquare, Search, Trophy } from "lucide-react";
import type { Messages } from "@/i18n/server";
import type { Locale } from "@/i18n/settings";
import FadeIn from "./FadeIn";
import { achievements, workHistory } from "@/data";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const achievementIcons = {
  learning: BookOpenText,
  tenancy: Database,
  delivery: MessagesSquare,
  search: Search,
  reports: FileSpreadsheet,
};

export default function Experience({ copy, locale }: { copy: Messages["experience"]; locale: Locale }) {
  const format = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
  const month = (iso: string) => format.format(new Date(iso + "-01T00:00:00Z")).toLocaleLowerCase(locale);
  return (
    <section id="experience" className="experience shell" aria-labelledby="experience-title">
      <h2 className="sr-only" id="experience-title">{copy.label}</h2>
      <Tabs defaultValue="work">
        <TabsList aria-labelledby="experience-title">
          <TabsTrigger value="work"><BriefcaseBusiness size={15} aria-hidden="true" />{copy.work}</TabsTrigger>
          <TabsTrigger value="achievements"><Trophy size={15} aria-hidden="true" />{copy.achievements}</TabsTrigger>
        </TabsList>

        <TabsContent value="work" className="experience-panel">
          <ol className="timeline">
            {workHistory.map((job, index) => (
              <FadeIn as="li" className="timeline-entry" delay={index * 45} key={job.id}>
                <span className="timeline-mark company-mark" data-company={job.mark} aria-hidden="true">{job.mark}</span>
                <div>
                  <p className="entry-meta">{month(job.start)} — {month(job.end)}</p>
                  <h3>{copy.jobs[job.id].company}</h3>
                  <p className="entry-role">{copy.jobs[job.id].role}</p>
                  <ul className="job-details">
                    {copy.jobs[job.id].details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  <ul className="job-stack" aria-label={copy.tech}>
                    {job.stack.map((item) => <li key={item}><Badge variant="outline">{item}</Badge></li>)}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </ol>
        </TabsContent>

        <TabsContent value="achievements" className="experience-panel">
          <ul className="timeline achievements">
            {achievements.map(({ id, company }, index) => {
              const Icon = achievementIcons[id];

              return (
                <FadeIn as="li" className="timeline-entry" delay={Math.min(index, 3) * 40} key={id}>
                  <span className="timeline-mark" aria-hidden="true"><Icon size={18} /></span>
                  <div>
                    <p className="entry-meta">{copy.jobs[company].company}</p>
                    <h3>{copy.cases[id].title}</h3>
                    <p className="entry-result">{copy.cases[id].result}</p>
                  </div>
                </FadeIn>
              );
            })}
          </ul>
        </TabsContent>
      </Tabs>
    </section>
  );
}
