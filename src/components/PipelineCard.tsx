import React from "react";
import { SiGooglecolab, SiJupyter } from "react-icons/si";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkBreaks from "remark-breaks";
import type { Pipeline } from "../../_data/data";

const NOTEBOOK_PREFIX = "/jupyter-notebook/";

const markdownComponents: Components = {
  p: ({ children }) => (
    <p className="text-sm leading-relaxed text-gray-600">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-gray-800">{children}</strong>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-1 pl-5 marker:text-gray-400">
      {children}
    </ul>
  ),
  li: ({ children }) => (
    <li className="text-sm leading-relaxed text-gray-600">{children}</li>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 hover:underline"
    >
      {children}
    </a>
  ),
};

export function PipelineCard({ pipeline }: { pipeline: Pipeline }) {
  const isNotebook = pipeline.url.startsWith(NOTEBOOK_PREFIX);
  const Icon = isNotebook ? SiJupyter : SiGooglecolab;

  return (
    <div className="rounded-xl border p-4 sm:p-5 md:p-5 bg-[#FAFAFA]">
      <div className="flex items-start gap-3">
        <Icon
          className={`mt-1 size-5 shrink-0 ${
            isNotebook ? "text-[#F37626]" : "text-[#F9AB00]"
          }`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-2">
          <a
            href={pipeline.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold hover:underline block break-words [overflow-wrap:anywhere]"
          >
            {pipeline.title}
          </a>

          <div className="space-y-1">
            <a
              href={pipeline.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline break-all block"
            >
              {pipeline.url}
            </a>
            {pipeline.deploy ? (
              <a
                href={pipeline.deploy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:underline break-all"
              >
                <span aria-hidden="true">Live demo:</span>
                <span className="break-all">{pipeline.deploy}</span>
              </a>
            ) : null}
          </div>

          <div className="mt-4 mb-2 space-y-2 break-words [overflow-wrap:anywhere]">
            <ReactMarkdown
              remarkPlugins={[remarkBreaks]}
              components={markdownComponents}
            >
              {pipeline.description}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
