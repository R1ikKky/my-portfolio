import { Braces, Database, Layers3 } from "lucide-react";
import { techGroups } from "@/data";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const techIcons = {
  api: Braces,
  data: Database,
  delivery: Layers3,
};

export default function TechStack() {
  return (
    <section id="stack" className="content-section profile shell" aria-labelledby="profile-title">
      <Tabs defaultValue="work">
        <div className="section-heading">
          <h2 id="profile-title">Задачи и стек</h2>
          <TabsList aria-label="Задачи и стек">
            <TabsTrigger value="work"><Braces size={16} aria-hidden="true" /> Чем занимаюсь</TabsTrigger>
            <TabsTrigger value="stack"><Layers3 size={16} aria-hidden="true" /> Стек</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="work" className="profile-panel">
          <ul className="profile-timeline">
            {techGroups.map(({ id, title, description }) => {
              const Icon = techIcons[id];

              return (
                <li key={id} className="profile-row">
                  <span className="channel-icon" aria-hidden="true"><Icon size={17} /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </TabsContent>

        <TabsContent value="stack" className="profile-panel">
          <div className="profile-stack">
            {techGroups.map(({ id, title, items }) => (
              <div key={id} className="profile-stack-row">
                <h3>{title}</h3>
                <ul className="tag-list" aria-label={title}>
                  {items.map((item) => (
                    <li key={item}><Badge variant="outline">{item}</Badge></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
