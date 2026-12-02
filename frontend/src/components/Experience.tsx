import { BookOpenText, BriefcaseBusiness, Database, MessagesSquare, Search, Trophy } from "lucide-react";
import { achievements, workHistory } from "@/data";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const achievementIcons = {
  learning: BookOpenText,
  tenancy: Database,
  delivery: MessagesSquare,
  search: Search,
};

export default function Experience() {
  return (
    <section className="experience shell" aria-labelledby="experience-title">
      <h2 className="sr-only" id="experience-title">Опыт и достижения</h2>
      <Tabs defaultValue="work">
        <TabsList aria-labelledby="experience-title">
          <TabsTrigger value="work"><BriefcaseBusiness size={15} aria-hidden="true" />Работа</TabsTrigger>
          <TabsTrigger value="achievements"><Trophy size={15} aria-hidden="true" />Достижения</TabsTrigger>
        </TabsList>

        <TabsContent value="work" className="experience-panel">
          <ol className="timeline">
            {workHistory.map((job) => (
              <li className="timeline-entry" key={job.company}>
                <span className="timeline-mark company-mark" data-company={job.mark} aria-hidden="true">{job.mark}</span>
                <div>
                  <p className="entry-meta">{job.period}</p>
                  <h3>{job.company}</h3>
                  <p className="entry-role">{job.role}</p>
                  <ul className="job-details">
                    {job.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                  <ul className="job-stack" aria-label="Технологии">
                    {job.stack.map((item) => <li key={item}><Badge variant="outline">{item}</Badge></li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </TabsContent>

        <TabsContent value="achievements" className="experience-panel">
          <ul className="timeline achievements">
            {achievements.map(({ id, company, title, result }) => {
              const Icon = achievementIcons[id];

              return (
                <li className="timeline-entry" key={id}>
                  <span className="timeline-mark" aria-hidden="true"><Icon size={18} /></span>
                  <div>
                    <p className="entry-meta">{company}</p>
                    <h3>{title}</h3>
                    <p className="entry-result">{result}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </TabsContent>
      </Tabs>
    </section>
  );
}
