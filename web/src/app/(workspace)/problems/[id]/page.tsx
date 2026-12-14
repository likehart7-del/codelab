import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProblemPane from "@/components/problem/ProblemPane";
import SolveWorkspace from "@/components/problem/SolveWorkspace";
import { getNeighbors, getProblem, problems } from "@/data/problems";
import { submissions } from "@/data/submissions";
import "@/styles/pages/problem.css";

interface Props {
  params: Promise<{ id: string }>;
}

/** 더미 데이터의 모든 문제를 빌드 때 미리 만들어 둠 */
export function generateStaticParams() {
  return problems.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const problem = getProblem(Number(id));
  return { title: problem ? `#${problem.id} ${problem.title}` : "문제를 찾을 수 없어요" };
}

export default async function ProblemSolvePage({ params }: Props) {
  const { id } = await params;
  const problem = getProblem(Number(id));
  if (!problem) notFound();

  const { prev, next } = getNeighbors(problem.id);
  const lastSubmission = submissions.find((s) => s.isMine && s.problemId === problem.id);

  return (
    <main className="solve">
      <ProblemPane problem={problem} prev={prev} next={next} />
      <SolveWorkspace
        samples={problem.samples ?? []}
        templates={problem.templates ?? {}}
        lastSubmission={lastSubmission}
      />
    </main>
  );
}
