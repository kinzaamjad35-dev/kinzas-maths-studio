// Mock Gemini + xAI endpoints for offline testing
const http = require('http');
const deck = { title: 'Quadratic graphs', subtitle: 'Higher', theme: 'violet', slides: [
  { layout: 'title', title: 'Quadratic graphs', kicker: 'AQA GCSE' },
  { title: 'Key features', items: [{ type: 'bullets', items: ['Roots are where $y=0$', 'Turning point', 'Line of symmetry'] }, { type: 'formula', latex: 'y = (x-a)^2 + b', caption: 'Turning point at $(a, b)$' }], tips: [{ kind: 'tip', text: 'Never join points with a ruler' }, { kind: 'warning', text: '$(-3)^2 = 9$ not $-9$' }] },
  { title: 'Table of values', items: [{ type: 'table', headers: ['x', '-2', '-1', '0', '1', '2'], rows: [['y = x²', '4', '1', '0', '1', '4']] }, { type: 'graph', functions: [{ expr: 'x^2-4', label: 'y = x² − 4' }], xmin: -4, xmax: 4, ymin: -5, ymax: 8, points: [{ x: 2, y: 0, label: 'root' }] }], tips: [{ kind: 'exam', text: 'Plot accurately to ±½ square' }] },
  { title: 'Worked example', items: [{ type: 'steps', title: 'Find the turning point of $y=x^2-6x+5$', items: ['Complete the square: $(x-3)^2-9+5$', '$=(x-3)^2-4$', 'Turning point $(3,-4)$'] }, { type: 'question', text: 'Find the turning point of $y=x^2+4x+1$', answer: '$(-2,-3)$' }, { type: 'bar', labels: ['A', 'B'], values: [3, 5] }] } ] };
const md = `## 👀 What the question is asking\nSolve $x^2+5x+6=0$.\n## 🪜 Step-by-step solution\n1. Factorise: $(x+2)(x+3)=0$\n2. So $x=-2$ or $x=-3$\n## ✅ Final answer\n**x = −2 or x = −3**\n## 💬 Follow-up questions you could ask\n- Why do we set each bracket to zero?\n- Can you show the formula method?\n`;
const practice = { title: 'Practice: quadratics', questions: [{ question: 'Solve $x^2-9=0$', marks: 2, grade: '5', answer: '$x=\\pm3$', working: '$x^2=9$ so $x=\\pm 3$', spec_ref: 'A18' }, { question: 'Factorise $x^2+7x+12$', marks: 2, grade: '4', answer: '$(x+3)(x+4)$', working: 'Find two numbers that multiply to 12 and add to 7: 3 and 4.', spec_ref: 'A4' }] };
function answer(text, isJson) {
  if (/exactly: Hello|exactly: The AI/.test(text)) return 'The AI is working. Circles have no corners.';
  if (/presentation/.test(text)) return JSON.stringify(deck);
  if (/NEW practice questions/.test(text)) return JSON.stringify(practice);
  return md;
}
module.exports = { answer };
