import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import featuresMarkdown from "@/data/features.md";
import { useMarkdown } from "@/hooks/use-markdown";

export default function Features() {
  const content = useMarkdown(featuresMarkdown, null);

  return (
    <DocLayout>
      <div className="container p-6">
        <MarkdownRenderer content={content} />
      </div>
    </DocLayout>
  );
}
