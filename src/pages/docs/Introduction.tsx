import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import data from "@/data/intro.md";
import { useMarkdown } from "@/hooks/use-markdown";

export default function Introduction() {
  const content = useMarkdown(data, null);
  return (
    <DocLayout>
      <div className="container  p-6 ">
        <MarkdownRenderer content={content} />
      </div>
    </DocLayout>
  );
}
