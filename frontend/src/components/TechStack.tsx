import { Braces, Database, Layers3 } from "lucide-react";
import { techGroups } from "@/data";
import FadeIn from "./FadeIn";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

const techIcons = {
  api: Braces,
  data: Database,
  delivery: Layers3,
};

export default function TechStack() {
  return (
    <section id="stack" className="content-section shell" aria-labelledby="stack-title">
      <div className="stack-layout">
        <FadeIn className="section-heading">
          <div>
            <p className="section-label">Стек</p>
            <h2 id="stack-title">Что могу взять на себя</h2>
            <p>От схемы данных и бизнес-логики до рабочего сервиса, который можно развернуть.</p>
          </div>
        </FadeIn>

        <div className="stack-grid">
          {techGroups.map(({ id, title, description, items }, index) => {
            const Icon = techIcons[id];

            return (
              <FadeIn key={id} delay={index * 70}>
                <Card className="stack-card">
                  <span className="channel-icon" aria-hidden="true"><Icon size={20} /></span>
                  <div className="stack-card-copy">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul className="tag-list" aria-label="Технологии">
                      {items.map((item) => (
                        <li key={item}><Badge variant="outline">{item}</Badge></li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
