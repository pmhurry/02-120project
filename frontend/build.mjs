import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = new URL('../frontend_dist/', import.meta.url);
await mkdir(output, {recursive: true});
await build({
  absWorkingDir: root,
  entryPoints: ['src/main.jsx'],
  outdir: fileURLToPath(output),
  bundle: true,
  minify: true,
  jsx: 'automatic',
  define: {'process.env.NODE_ENV': '"production"'},
});
await copyFile(new URL('index.html', import.meta.url), new URL('index.html', output));
await copyFile(new URL('../results/checkpoint4_demo.mp4', import.meta.url),
  new URL('checkpoint4_demo.mp4', output));
await Promise.all(
  ['heldout_evaluation.json', 'heldout_predictions.csv', 'heldout_plot.svg'].map(name =>
    copyFile(new URL('../results/compound_activity/' + name, import.meta.url), new URL(name, output))
  )
);

const hostedLinks = new Map([
  ['results/compound_activity/reviewed_compounds.csv', '/exports/compounds'],
  ['results/compound_activity/heldout_evaluation.json', '/assets/heldout_evaluation.json'],
  ['results/compound_activity/heldout_predictions.csv', '/assets/heldout_predictions.csv'],
]);
for (const [source, name, title] of [
  ['FINAL_EVIDENCE.md', 'checkpoint4_evidence.html', 'Checkpoint 4 evidence review'],
  ['DEMO_NARRATION.md', 'checkpoint4_narration.html', 'Checkpoint 4 demonstration narration'],
]) {
  const markdown = await readFile(new URL('../' + source, import.meta.url), 'utf8');
  const body = marked.parse(markdown, {
    walkTokens(token) {
      if (token.type === 'link' && !/^(?:[a-z][a-z0-9+.-]*:|[\/#])/i.test(token.href)) {
        token.href = hostedLinks.get(token.href) ??
          new URL(token.href, 'https://github.com/pmhurry/02-120project/blob/main/').href;
      }
    },
  });
  await writeFile(new URL(name, output), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Spatial Target Evidence</title>
  <link rel="stylesheet" href="/assets/main.css">
</head>
<body>
  <main class="guide">
    <article class="card guide-section checkpoint-document">
      <p><a href="/?view=guide">Back to the project guide</a></p>
      ${body}
    </article>
  </main>
</body>
</html>`);
}
