import {useEffect, useRef, useState} from 'react';
import './home.css';

const views = [
  {href: '/?view=explorer', name: 'Target explorer', detail: 'Compare genes, inspect spatial maps, and download the ranked evidence.'},
  {href: '/?view=guide#checkpoint-four', name: 'Project findings', detail: 'Watch the demonstration and read the report on the three reviewed targets.'},
  {href: '/?view=predictions', name: 'Model evaluation', detail: 'See how galectin-3 predictions compare with experiments and a baseline.'},
];

function TissueAnimation({rows, error}) {
  const canvas = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!rows?.length) return;
    const plot = canvas.current.getContext('2d');
    const points = rows.map(row => ({x: Number(row.x), y: Number(row.y), annotated: row.annotated === 'True'}));
    const x = points.map(point => point.x);
    const y = points.map(point => point.y);
    const minX = Math.min(...x), maxX = Math.max(...x);
    const minY = Math.min(...y), maxY = Math.max(...y);
    const scale = Math.min(660 / (maxX - minX), 535 / (maxY - minY));
    const left = (860 - (maxX - minX) * scale) / 2;
    const top = (640 - (maxY - minY) * scale) / 2;

    plot.clearRect(0, 0, 860, 640);
    for (const point of points) {
      plot.fillStyle = point.annotated ? '#ffbc99' : '#a9b7fc';
      plot.globalAlpha = point.annotated ? 0.96 : 0.64;
      plot.beginPath();
      plot.arc(left + (point.x - minX) * scale, top + (point.y - minY) * scale, 2.55, 0, Math.PI * 2);
      plot.fill();
    }
  }, [rows]);

  return <figure className="tissue-figure" data-paused={paused}>
    <figcaption className="tissue-caption">
      <div><strong>Mouse liver tissue</strong><span>48 hours after injury · Mouse 4</span></div>
      <button type="button" className="motion-toggle" onClick={() => setPaused(value => !value)}>
        {paused ? 'Play animation' : 'Pause animation'}
      </button>
    </figcaption>
    <div className="tissue-stage">
      <canvas ref={canvas} width="860" height="640" role="img" hidden={Boolean(error)}
        aria-label="Spatial transcriptomics spots from mouse 4 at 48 hours. Peach spots show the annotated region, and lavender spots show the other region."/>
      {error ? <p className="tissue-status" role="status">The tissue map is temporarily unavailable.</p> :
        <div className="tissue-sweep" aria-hidden="true"/>}
    </div>
    <div className="tissue-legend">
      <span><i aria-hidden="true"/>Annotated region</span>
      <span><i aria-hidden="true"/>Other region</span>
    </div>
  </figure>;
}

export default function Home({rows, error}) {
  return <main className="home">
    <section className="home-hero">
      <div className="home-intro">
        <h1>Where liver injury leaves its mark.</h1>
        <p>Explore how gene expression changes across injured mouse liver tissue, and which targets the evidence points to for follow-up.</p>
        <div className="home-actions">
          <a href={views[0].href} className="home-primary">Explore the data <span aria-hidden="true">↗</span></a>
          <a href={views[1].href} className="home-secondary">Watch the demo <span aria-hidden="true">→</span></a>
        </div>
        <dl className="home-stats">
          <div><dt>Spatial spots</dt><dd>17,370</dd></div>
          <div><dt>Mouse samples</dt><dd>6</dd></div>
          <div><dt>Ranked targets</dt><dd>2,248</dd></div>
        </dl>
      </div>
      <TissueAnimation rows={rows} error={error}/>
    </section>
    <section className="home-destinations" aria-label="Explore the project">
      {views.map(view => <a key={view.href} href={view.href}>
        <div><h2>{view.name}</h2><p>{view.detail}</p></div>
        <span aria-hidden="true">↗</span>
      </a>)}
    </section>
  </main>;
}
