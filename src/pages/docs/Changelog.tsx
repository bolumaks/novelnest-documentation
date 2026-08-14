import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";
import changelogMarkdown from "@/data/changelog.md";
import { useMarkdown } from "@/hooks/use-markdown";

export default function Changelog() {
  const content = useMarkdown(changelogMarkdown, null);

  return (
    <DocLayout>
      <div className="container p-6">
        <MarkdownRenderer content={content} />
      </div>
    </DocLayout>
  );
}
