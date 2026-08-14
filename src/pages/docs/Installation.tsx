import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import installationMarkdown from "@/data/installation.md";
import { useMarkdown } from "@/hooks/use-markdown";

export default function Installation() {
  const content = useMarkdown(installationMarkdown, null);

  return (
    <DocLayout>
      <div className="container p-6">
        <MarkdownRenderer content={content} />
      </div>
    </DocLayout>
  );
}
