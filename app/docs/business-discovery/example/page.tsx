import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { pageMetadata } from "@/lib/seo";

const title = "一页问题定义示例：设备告警工单";
const description = "从合成访谈和工单记录出发，明确售后工程师的卡点、计时口径和首轮验证决策。";

export const metadata = pageMetadata({
  title,
  description,
  path: "/docs/business-discovery/example/",
  keywords: ["客户访谈", "问题定义", "售后工单"],
  article: true,
  updatedAt: "2026-12-07",
});

export default async function ProblemBriefExamplePage() {
  const source = await readFile(
    path.join(process.cwd(), "app/docs/business-discovery/example/brief.mdx"),
    "utf8",
  );
  const { content } = await compileMDX({
    source,
    options: { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } },
  });

  return (
    <main className="topic-page problem-brief-page" id="main-content">
      <article className="doc-article">
        <nav className="breadcrumbs" aria-label="面包屑">
          <Link href="/docs/business-discovery/">← 返回客户访谈与问题定义</Link>
        </nav>
        <header className="doc-header">
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        <div className="mdx-content">{content}</div>
      </article>
    </main>
  );
}
