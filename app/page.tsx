import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, Layers } from "lucide-react";
import { categories, getAllDocs } from "@/lib/docs";
import { framework } from "@/lib/framework";
import { pageMetadata, structuredData } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

const homeTitle = "FDE 前沿部署工程师指南｜学习路线、行业实战与模板";
const homeDescription = "了解 FDE（Forward Deployed Engineer，前沿部署工程师）的职责与成长路线，学习客户发现、RAG、Agent、AI 评测和上线验收。含制造、金融、医疗文书和政务实战，以及可编辑的 Excel 交付模板。";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  keywords: ["前沿部署工程师", "FDE 学习路线", "FDE 行业实战", "AI 项目交付", "RAG", "Agent", "AI 评测", "项目交付模板"],
});

const learningRoutes = [
  { title: "FDE 零基础入门", description: "了解岗位职责，补齐软件工程基础，完成一页客户问题定义。", href: "/docs/knowledge-map/#route-beginner", label: "查看 FDE 入门路线", icon: Compass },
  { title: "AI 项目交付实战", description: "以售后工单助手为练习，从客户访谈走到方案设计、评测和运维移交。", href: "/docs/capstone-project/", label: "做端到端交付项目", icon: BookOpen },
  { title: "FDE 进阶提升", description: "练习 Agent 权限、系统可靠性和成本优化，把现场经验沉淀成可复用方案。", href: "/docs/knowledge-map/#route-advanced", label: "查看 FDE 进阶路线", icon: Layers },
];

const featuredArticles = [
  "business-discovery", "rag-knowledge-engineering", "agent-workflows", "ai-evaluation-and-acceptance",
];

const industryPage = "/docs/cases-and-toolkit/";
const industryCases = [
  { title: "制造业视觉质检", description: "按型号、批次和班次评测漏检、误报与人工复检。重点练习出现严重漏检时怎样停、怎样退回原工序。" },
  { title: "金融合规审查辅助", description: "根据生效条款检查材料，保留引用和人工签核。练习处理缺件、版本冲突与访问权限。" },
  { title: "医疗文书完整性核对", description: "用合成病历检查行政字段，练习字段规则、冲突版本和人工复核交接。" },
  { title: "政务办事材料预检", description: "核对事项要求和材料版本，练习处理特殊情形、上游不可用和人工受理。" },
];

export default function Home() {
  const docs = getAllDocs();
  const picks = featuredArticles.flatMap(slug => docs.filter(doc => doc.slug === slug));
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/#home`,
    name: homeTitle,
    url: `${siteUrl}/`,
    description: homeDescription,
    inLanguage: "zh-CN",
    isPartOf: { "@id": `${siteUrl}/#website` },
    mainEntity: {
      "@type": "ItemList",
      name: "FDE 知识专题",
      itemListElement: categories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.title,
        url: `${siteUrl}/topics/${category.id}/`,
      })),
    },
  };

  return (
    <main id="main-content" className="home-v2">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">FDE 前沿部署工程师学习指南</h1>
          <p>FDE（Forward Deployed Engineer，前沿部署工程师）深入客户工作现场，把业务问题转成可运行、可验收的软件与 AI 系统。沿学习路线掌握客户发现、RAG、Agent 和 AI 评测，再用行业案例练习从试点到上线移交。</p>
          <div className="hero-actions">
            <Link className="hero-cta" href="#learning-paths">选择 FDE 学习路线 <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <Link className="hero-secondary" href="#industry-cases">浏览行业实战 <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="hero-stats" aria-label="知识库规模">
            <li><strong>{docs.length}</strong> 个学习主题</li>
            <li><strong>{framework.phases.length}</strong> 个交付阶段</li>
            <li><strong>{framework.lanes.length}</strong> 类核心能力</li>
          </ul>
        </div>
        <nav className="hero-note" aria-labelledby="quick-links-title">
          <h2 id="quick-links-title">按任务查找</h2>
          <Link href="/docs/role-and-competency/">了解 FDE 岗位与能力模型 <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/docs/knowledge-map/#framework">查看六阶段交付框架 <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/docs/delivery-templates/">下载 Excel 交付模板 <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </nav>
      </section>

      <section className="home-section" id="learning-paths" aria-labelledby="learning-title">
        <div className="section-heading">
          <h2 id="learning-title">FDE 学习路线</h2>
          <Link className="home-section-link" href="/docs/knowledge-map/#learning-routes">完整学习计划 <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className="home-entry">
          {learningRoutes.map(route => (
            <article key={route.href}>
              <route.icon size={23} aria-hidden="true" />
              <h3>{route.title}</h3>
              <p>{route.description}</p>
              <Link href={route.href}>{route.label} <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-industry" id="industry-cases" aria-labelledby="industry-title">
        <div className="section-heading">
          <h2 id="industry-title">FDE 行业实战案例</h2>
          <Link className="home-section-link" href="/templates/industry-labs.xlsx">下载行业练习工作簿 <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <p className="home-section-intro">用合成样本练习选场景、定验收标准、处理失败和交接。每个案例都给出可以提交的工作成果。</p>
        <div className="home-case-grid">
          {industryCases.map(item => (
            <article key={item.title}>
              <h3><Link href={`${industryPage}#${encodeURIComponent(item.title)}`}>{item.title} <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-domains" id="knowledge-domains" aria-labelledby="domains-title">
        <div className="section-heading">
          <h2 id="domains-title">FDE 知识专题</h2>
          <Link className="home-section-link" href="/docs/knowledge-map/#route-all">浏览全部 {docs.length} 个主题 <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
        <ul className="domain-tiles">
          {categories.map(category => (
            <li key={category.id}>
              <h3><Link id={`domain-${category.id}`} href={`/topics/${category.id}/`}>{category.title} <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
              <p>{category.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-section home-picks" aria-labelledby="picks-title">
        <div className="section-heading"><h2 id="picks-title">从客户发现到 AI 验收</h2></div>
        <div className="home-article-grid">
          {picks.map(doc => (
            <article key={doc.slug}>
              <h3><Link href={`/docs/${doc.slug}/`}>{doc.title} <ArrowUpRight size={15} aria-hidden="true" /></Link></h3>
              <p>{doc.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section home-questions" aria-labelledby="questions-title">
        <div className="section-heading"><h2 id="questions-title">FDE 入门常见问题</h2></div>
        <dl>
          <div>
            <dt>FDE 工程师平时做什么？</dt>
            <dd>常见工作包括客户访谈、原型验证、编写和集成软件、验收上线，以及把现场共性问题反馈给产品团队。实际职责取决于公司与项目。查看 <Link href="/docs/role-and-competency/">FDE 的职责与协作边界</Link>。</dd>
          </div>
          <div>
            <dt>学习 FDE 要先掌握什么？</dt>
            <dd>从一项真实工作任务开始，练习写问题定义和指标。同步掌握编程、接口、数据处理、测试和调试，再完成一次可复现的交付练习。查看<Link href="/docs/engineering-foundations/">工程基础与开发环境</Link>。</dd>
          </div>
          <div>
            <dt>哪里能下载 FDE 项目交付模板？</dt>
            <dd><Link href="/docs/delivery-templates/">Excel 项目交付模板目录</Link>提供问题定义、架构决策、AI 评测、上线检查、验收移交和故障复盘等可编辑表格。</dd>
          </div>
        </dl>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(schema) }} />
    </main>
  );
}
