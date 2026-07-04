import { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | 바이브코딩",
  description: "바이브코딩으로 만든 프로젝트 모음. MVP, SaaS, 자동화, AI.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeader
        label="Projects"
        title="All Projects"
        description={`${projects.length}개의 프로젝트. 각각 Vibe Prompt, Build Log, Live Demo를 확인하세요.`}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
