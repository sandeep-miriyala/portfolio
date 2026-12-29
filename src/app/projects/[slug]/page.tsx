import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import config from "@config";
import { PROJECTS, getProject } from "@/data/projects";
import { ArrowLeftIcon, ExternalIcon } from "@yuktishaalaa/yuktai/icons";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    openGraph: { title: `${project.name} · ${config.title}`, description: project.description },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <section className="wrap pf-section pf-project-page" aria-labelledby="project-title">
      <Link className="pf-back" href="/#work">
        <ArrowLeftIcon size={16} aria-hidden="true" />
        Back to selected work
      </Link>

      <span className="pf-ico pf-project-page-ico">
        <project.icon size={28} aria-hidden="true" />
      </span>
      <h1 id="project-title">{project.name}</h1>
      {project.tags && <p className="pf-tags">{project.tags}</p>}
      <p className="pf-project-page-desc">{project.description}</p>

      {project.links.length > 0 && (
        <div className="pf-links">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <ExternalIcon size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      <nav className="pf-project-nav" aria-label="Other projects">
        <h2>More projects</h2>
        <ul>
          {PROJECTS.filter((p) => p.slug !== project.slug).map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`}>
                <span className="pf-ico"><p.icon size={20} aria-hidden="true" /></span>
                <span>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
