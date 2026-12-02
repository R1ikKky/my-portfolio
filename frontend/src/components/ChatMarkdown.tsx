import { memo } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatReply } from "@/lib/chat/stream";

const plugins = [remarkGfm];

export default memo(function ChatMarkdown({ text, links }: { text: string; links?: ChatReply["links"] }) {
  return <div className="chat-markdown">
    <Markdown remarkPlugins={plugins} skipHtml components={{
      a: ({ href, children }) => {
        const link = links?.find(item => item.href.replace(/\/$/, "") === href?.replace(/\/$/, ""));
        return link ? <a href={link.href} target="_blank" rel="noopener noreferrer">{children}</a> : <>{children}</>;
      },
      img: ({ alt }) => <>{alt}</>,
      table: ({ children }) => <div className="chat-table-scroll"><table>{children}</table></div>,
    }}>{text}</Markdown>
  </div>;
});
