import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import mermaid from 'mermaid';
import 'katex/dist/katex.min.css';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { Tap3pLogo } from './Tap3pLogo';
import whitepaperRaw from '../../WHITEPAPER.md?raw';

let mermaidRenderCounter = 0;

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'loose',
  theme: 'dark',
  flowchart: {
    useMaxWidth: true,
  },
  sequence: {
    useMaxWidth: true,
  },
  themeVariables: {
    darkMode: true,
    background: '#12141a',
    primaryColor: '#1e1b4b',
    primaryTextColor: '#f4f4f5',
    primaryBorderColor: '#6366f1',
    lineColor: '#94a3b8',
    secondaryColor: '#18181b',
    tertiaryColor: '#18181b',
    actorBkg: '#1e1b4b',
    actorBorder: '#6366f1',
    actorTextColor: '#f4f4f5',
    signalColor: '#cbd5e1',
    signalTextColor: '#f4f4f5',
    labelBoxBkgColor: '#18181b',
    labelBoxBorderColor: '#3f3f46',
    labelTextColor: '#e4e4e7',
    noteBkgColor: '#1e293b',
    noteBorderColor: '#475569',
    noteTextColor: '#f4f4f5',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
});

const MermaidDiagram: React.FC<{ chart: string }> = ({ chart }) => {
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const renderId = `tap3p-mermaid-${++mermaidRenderCounter}`;

    const renderChart = async () => {
      try {
        const { svg: rendered } = await mermaid.render(renderId, chart);
        if (!cancelled) {
          setSvg(rendered);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Diagram render error');
        }
      } finally {
        // Clean up any stray temp node Mermaid leaves in document.body on error
        const stray = document.getElementById(`d${renderId}`);
        if (stray) stray.remove();
      }
    };

    renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart]);

  if (error) {
    return (
      <pre className="my-6 p-4 rounded-xl bg-[#12141a] border border-zinc-800/80 overflow-x-auto text-xs font-mono text-zinc-400">
        {chart}
      </pre>
    );
  }

  return (
    <div
      className="my-6 p-5 rounded-2xl bg-[#12141a] border border-zinc-800/80 overflow-x-auto flex justify-center min-h-[120px] [&_svg]:max-w-full [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};

interface WhitepaperViewProps {
  onBack: () => void;
  onLaunchApp: () => void;
}

export const WhitepaperView: React.FC<WhitepaperViewProps> = ({
  onBack,
  onLaunchApp,
}) => {
  return (
    <div className="min-h-screen bg-[#0a0b0e] text-zinc-100 flex flex-col">
      <header className="border-b border-zinc-800/70 bg-[#0a0b0e]/90 backdrop-blur sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Home
            </button>
            <span className="text-zinc-700">/</span>
            <button
              onClick={onBack}
              className="cursor-pointer hover:opacity-90 transition"
              title="Back to tap3p Home"
            >
              <Tap3pLogo size={26} />
            </button>
          </div>

          <button
            onClick={onLaunchApp}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
          >
            Launch App
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <article className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400 mb-6">
          <FileText className="w-3.5 h-3.5 text-indigo-400" />
          Protocol Whitepaper
        </div>

        <div className="whitepaper-content space-y-4">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight pb-2">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight pt-8 pb-1 border-t border-zinc-800/70 mt-8">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-base sm:text-lg font-semibold text-zinc-100 pt-4">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-sm font-semibold text-indigo-300 pt-3">
                  {children}
                </h4>
              ),
              p: ({ children }) => (
                <p className="text-[15px] text-zinc-300 leading-7">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc pl-6 space-y-2 text-[15px] text-zinc-300 leading-7">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal pl-6 space-y-2 text-[15px] text-zinc-300 leading-7">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="pl-1">{children}</li>,
              strong: ({ children }) => (
                <strong className="font-semibold text-white">{children}</strong>
              ),
              em: ({ children }) => (
                <em className="italic text-zinc-200">{children}</em>
              ),
              hr: () => <hr className="border-zinc-800/80 my-8" />,
              table: ({ children }) => (
                <div className="my-6 overflow-x-auto rounded-xl border border-zinc-800/80 bg-[#12141a]">
                  <table className="w-full text-left text-xs sm:text-sm">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="border-b border-zinc-800 text-zinc-200 bg-zinc-900/60">
                  {children}
                </thead>
              ),
              tbody: ({ children }) => (
                <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                  {children}
                </tbody>
              ),
              th: ({ children }) => (
                <th className="px-4 py-3 font-medium">{children}</th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-3 leading-relaxed">{children}</td>
              ),
              code: ({ className, children, ...props }) => {
                const match = /language-(\w+)/.exec(className || '');
                const lang = match?.[1];
                const raw = String(children).replace(/\n$/, '');

                if (lang === 'mermaid') {
                  return <MermaidDiagram chart={raw} />;
                }

                if (className) {
                  return (
                    <pre className="my-4 p-4 rounded-xl bg-[#12141a] border border-zinc-800/80 overflow-x-auto text-xs font-mono text-zinc-300 leading-relaxed">
                      <code {...props}>{children}</code>
                    </pre>
                  );
                }

                return (
                  <code
                    className="px-1.5 py-0.5 rounded bg-zinc-800/90 text-indigo-300 font-mono text-[13px]"
                    {...props}
                  >
                    {children}
                  </code>
                );
              },
              pre: ({ children }) => <>{children}</>,
            }}
          >
            {whitepaperRaw}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
};
