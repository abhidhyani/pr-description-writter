import { useMemo, useState } from 'react';
import type { PrData } from '../types';
import { Copy, CheckCircle2 } from 'lucide-react';

interface PrPreviewProps {
  data: PrData;
}

export const PrPreview: React.FC<PrPreviewProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const generateMarkdown = useMemo(() => {
    let md = '';

    if (data.title) {
      md += `# ${data.title}\n\n`;
    }

    if (data.ticketLink) {
      md += `**Ticket:** ${data.ticketLink.startsWith('http') ? `[Link](${data.ticketLink})` : data.ticketLink}\n\n`;
    }

    md += `## Type of Change\n`;
    md += `- [${data.type === 'feature' ? 'x' : ' '}] 🚀 Feature\n`;
    md += `- [${data.type === 'bugfix' ? 'x' : ' '}] 🐛 Bugfix\n`;
    md += `- [${data.type === 'refactor' ? 'x' : ' '}] 🔨 Refactor\n`;
    md += `- [${data.type === 'docs' ? 'x' : ' '}] 📝 Documentation\n`;
    md += `- [${data.type === 'chore' ? 'x' : ' '}] ⚙️ Chore\n\n`;

    md += `## Summary\n`;
    md += `${data.summary || '_No summary provided._'}\n\n`;

    md += `## Testing Steps\n`;
    if (data.testingSteps) {
      md += `${data.testingSteps}\n\n`;
    } else {
      md += `_No testing steps provided._\n\n`;
    }

    md += `## Checklists\n`;
    md += `- [${data.requiresConfigUpdate ? 'x' : ' '}] Requires Configuration Updates\n`;
    md += `- [${data.requiresDbMigration ? 'x' : ' '}] Requires Database Migrations\n`;
    md += `- [ ] Code follows project conventions\n`;
    md += `- [ ] Self-reviewed the changes\n`;

    return md;
  }, [data]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Preview</h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
        >
          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy Markdown'}
        </button>
      </div>
      
      <div className="flex-grow bg-gray-50 border border-gray-200 rounded-md p-4 overflow-auto font-mono text-sm whitespace-pre-wrap text-gray-700">
        {generateMarkdown}
      </div>
    </div>
  );
};