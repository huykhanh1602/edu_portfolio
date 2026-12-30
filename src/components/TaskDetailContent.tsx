import {
  AlertCircle,
  CheckCircle2,
  FolderTree,
  Lightbulb,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import type { TaskItem } from "@/data/tasks";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

interface TaskDetailContentProps {
  task: TaskItem;
}

export function TaskDetailContent({ task }: TaskDetailContentProps) {
  return (
    <div className="space-y-6">
      {/* Objectives */}
      <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
          <Target className="h-5 w-5 text-[#7AA2F7]" />
          Mục tiêu nhiệm vụ
        </h2>
        <ul className="space-y-2.5 text-sm leading-relaxed text-[#E4E4E7]">
          {task.objectives.map((objective, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9ECE6A]" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Task 1: Folder tree, naming rules, design reasons */}
      {task.folderTree && (
        <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
            <FolderTree className="h-5 w-5 text-[#7AA2F7]" />
            Cấu trúc cây thư mục đề xuất
          </h2>
          <pre className="overflow-x-auto rounded-xl border border-[#27272A] bg-[#09090B] p-4 font-mono text-xs leading-6 text-[#E4E4E7] sm:text-sm">
            {task.folderTree}
          </pre>
        </section>
      )}

      {task.namingRules && task.namingRules.length > 0 && (
        <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 text-lg font-semibold text-[#E4E4E7]">
            Quy tắc đặt tên tệp và thư mục
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#27272A] text-xs tracking-wider text-[#A1A1AA] uppercase">
                  <th className="py-2.5 pr-4 font-semibold">Mẫu quy tắc</th>
                  <th className="px-4 py-2.5 font-semibold">Ví dụ</th>
                  <th className="py-2.5 pl-4 font-semibold">Ý nghĩa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                {task.namingRules.map((rule, idx) => (
                  <tr key={idx}>
                    <td className="py-3 pr-4 align-top">
                      <code className="rounded bg-[#18181B] px-2 py-0.5 font-mono text-xs text-[#7AA2F7]">
                        {rule.pattern}
                      </code>
                    </td>
                    <td className="px-4 py-3 align-top">
                      <code className="rounded bg-[#18181B] px-2 py-0.5 font-mono text-xs text-[#9ECE6A]">
                        {rule.example}
                      </code>
                    </td>
                    <td className="print-muted py-3 pl-4 align-top text-[#A1A1AA]">
                      {rule.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {task.designReasons && task.designReasons.length > 0 && (
        <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 text-lg font-semibold text-[#E4E4E7]">
            Lý do thiết kế cấu trúc
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {task.designReasons.map((reason, idx) => (
              <div
                key={idx}
                className="print-card avoid-break rounded-xl border border-[#27272A] bg-[#18181B] p-4"
              >
                <p className="mb-1.5 text-sm font-semibold text-[#7AA2F7]">
                  {reason.title}
                </p>
                <p className="print-muted text-sm leading-relaxed text-[#A1A1AA]">
                  {reason.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Task 2: Search operators table & reliability analysis */}
      {task.searchOperators && task.searchOperators.length > 0 && (
        <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <div className="mb-4 space-y-1">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
              <Search className="h-5 w-5 text-[#7AA2F7]" />
              Bảng toán tử tìm kiếm nâng cao
            </h2>
            {task.searchTopic && (
              <p className="print-muted text-sm text-[#A1A1AA]">
                {task.searchTopic}
              </p>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#27272A] text-xs tracking-wider text-[#A1A1AA] uppercase">
                  <th className="py-2.5 pr-4 font-semibold">Toán tử</th>
                  <th className="px-4 py-2.5 font-semibold">Cú pháp</th>
                  <th className="px-4 py-2.5 font-semibold">Mục đích</th>
                  <th className="py-2.5 pl-4 font-semibold">Ví dụ truy vấn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#27272A]">
                {task.searchOperators.map((op, idx) => (
                  <tr key={idx}>
                    <td className="py-3 pr-4 align-top">
                      <code className="rounded bg-[#7AA2F7]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#7AA2F7]">
                        {op.operator}
                      </code>
                    </td>
                    <td className="px-4 py-3 align-top font-mono text-xs text-[#E4E4E7]">
                      {op.syntax}
                    </td>
                    <td className="print-muted px-4 py-3 align-top text-[#A1A1AA]">
                      {op.purpose}
                    </td>
                    <td className="py-3 pl-4 align-top">
                      <code className="block rounded bg-[#09090B] px-2 py-1 font-mono text-xs text-[#9ECE6A]">
                        {op.exampleQuery}
                      </code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {task.reliabilityCriteria && task.reliabilityCriteria.length > 0 && (
        <section className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
            <ShieldCheck className="h-5 w-5 text-[#9ECE6A]" />
            Phân tích độ tin cậy nguồn thông tin
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {task.reliabilityCriteria.map((criterion, idx) => (
              <div
                key={idx}
                className="print-card avoid-break rounded-xl border border-[#27272A] bg-[#18181B] p-4"
              >
                <p className="text-sm font-semibold text-[#E4E4E7]">
                  {criterion.name}
                </p>
                <p className="print-accent mt-1 text-xs font-medium text-[#7AA2F7]">
                  {criterion.question}
                </p>
                <p className="print-muted mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {criterion.evaluation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Task 3: Before / After Prompt Comparison */}
      {task.promptBefore && task.promptAfter && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[#E4E4E7]">
              <Sparkles className="h-5 w-5 text-[#7AA2F7]" />
              So sánh song song Before / After
            </h2>
            {task.promptScenario && (
              <p className="print-muted text-sm text-[#A1A1AA]">
                {task.promptScenario}
              </p>
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Before */}
            <article className="print-card avoid-break flex flex-col rounded-2xl border border-[#27272A] bg-[#111116] p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#27272A] bg-[#18181B] px-2.5 py-0.5 text-xs font-semibold text-[#A1A1AA]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {task.promptBefore.label}
                </span>
              </div>
              <pre className="mb-4 whitespace-pre-wrap rounded-xl border border-[#27272A] bg-[#09090B] p-4 font-mono text-xs leading-relaxed text-[#E4E4E7]">
                {task.promptBefore.prompt}
              </pre>
              <p className="print-muted mb-3 text-sm leading-relaxed text-[#A1A1AA]">
                <strong className="text-[#E4E4E7]">Nhận xét đầu ra: </strong>
                {task.promptBefore.outputSummary}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-[#27272A] pt-3 text-xs text-[#A1A1AA]">
                {task.promptBefore.issuesOrStrengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A1A1AA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* After */}
            <article className="print-card avoid-break flex flex-col rounded-2xl border border-[#9ECE6A]/35 bg-[#111116] p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="print-badge inline-flex items-center gap-1.5 rounded-full border border-[#9ECE6A]/40 bg-[#9ECE6A]/10 px-2.5 py-0.5 text-xs font-semibold text-[#9ECE6A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {task.promptAfter.label}
                </span>
              </div>
              <pre className="mb-4 whitespace-pre-wrap rounded-xl border border-[#9ECE6A]/25 bg-[#09090B] p-4 font-mono text-xs leading-relaxed text-[#E4E4E7]">
                {task.promptAfter.prompt}
              </pre>
              <p className="print-muted mb-3 text-sm leading-relaxed text-[#A1A1AA]">
                <strong className="text-[#E4E4E7]">Nhận xét đầu ra: </strong>
                {task.promptAfter.outputSummary}
              </p>
              <ul className="mt-auto space-y-1.5 border-t border-[#27272A] pt-3 text-xs text-[#E4E4E7]">
                {task.promptAfter.issuesOrStrengths.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9ECE6A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {task.promptKeyImprovements && task.promptKeyImprovements.length > 0 && (
            <div className="print-card avoid-break rounded-2xl border border-[#27272A] bg-[#111116] p-5">
              <h3 className="mb-3 text-sm font-semibold text-[#7AA2F7]">
                Các yếu tố giúp Prompt cải tiến hiệu quả hơn
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {task.promptKeyImprovements.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#27272A] bg-[#18181B] px-3.5 py-2.5 text-sm text-[#E4E4E7]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Template sections for Tasks 4-6 */}
      {task.templateSections && task.templateSections.length > 0 && (
        <section className="space-y-4">
          {task.templateSections.map((section, idx) => (
            <article
              key={idx}
              className="print-card avoid-break rounded-2xl border border-dashed border-[#27272A] bg-[#111116] p-6"
            >
              <h2 className="mb-2 text-base font-semibold text-[#E4E4E7]">
                {idx + 1}. {section.title}
              </h2>
              <p className="print-muted text-sm leading-relaxed text-[#A1A1AA]">
                {section.placeholder}
              </p>
            </article>
          ))}
        </section>
      )}

      {/* Evidence / Image Placeholders */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#E4E4E7]">
          Minh họa & Ảnh chụp màn hình
        </h2>
        <div
          className={`grid gap-4 ${
            task.images.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {task.images.map((image) => (
            <ImagePlaceholder key={image.src} image={image} />
          ))}
        </div>
      </section>

      {/* Reflection */}
      <section className="print-card avoid-break rounded-2xl border border-[#7AA2F7]/25 bg-[#111116] p-6">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-[#7AA2F7]">
          <Lightbulb className="h-5 w-5" />
          Bài học rút ra & Tự phản tư
        </h2>
        <p className="text-sm leading-relaxed text-[#E4E4E7]">
          {task.reflection}
        </p>
      </section>
    </div>
  );
}
