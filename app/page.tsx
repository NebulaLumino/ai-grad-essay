'use client';

import { useState } from 'react';

export default function GradEssayPage() {
  const [essay, setEssay] = useState('');
  const [program, setProgram] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!essay.trim() || !program.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert graduate school admissions consultant. Provide detailed, constructive feedback on this application essay.

**Target Program:** ${program}
**Essay:**
${essay}

Provide a comprehensive review:

## Application Essay Review

### Overall Assessment
[Strong/solid/needs significant work overall impression]

### Narrative Strength
- **Hook:** [Does the opening grab attention? What's missing?]
- **Story arc:** [Is there a clear beginning, middle, and growth?]
- **Authenticity:** [Does the voice sound genuine or formulaic?]
- **Memorability:** [Will admissions readers remember this essay?]

### Structure Analysis
- **Introduction:** [Assessment + specific suggestions]
- **Body paragraphs:** [Assessment + suggestions]
- **Conclusion:** [Assessment + suggestions]
- **Transitions:** [Are paragraphs logically connected?]

### Program Fit Analysis
[How well does this essay align with what ${program} programs typically seek?]
[Specific ways to strengthen fit with program values]

### Strengths
- [Strength 1 with specific example from the essay]
- [Strength 2]

### Areas for Improvement
- [Issue 1] — [Specific suggestion]
- [Issue 2] — [Specific suggestion]

### Suggested Revision Priorities
1. [Most important change]
2. [Second priority]
3. [Third priority]

### Questions to Consider
[3 probing questions the applicant should ask themselves]

Format in clean markdown. Be honest, specific, and constructive.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">🎓</div>
          <h1 className="text-4xl font-bold text-pink-400 mb-2">Grad School Essay Reviewer</h1>
          <p className="text-gray-400">Get expert feedback on narrative, structure, and program fit</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Program</label>
            <input
              type="text"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              placeholder="e.g., Masters in Data Science at MIT, PhD Clinical Psychology at Stanford"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500/60 focus:border-pink-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Your Essay</label>
            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Paste your application essay or personal statement here..."
              rows={12}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500/60 focus:border-pink-500 transition resize-y"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 hover:bg-pink-500 disabled:bg-pink-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Reviewing Essay...' : 'Review My Essay'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-pink-400 mb-4">Essay Review</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
