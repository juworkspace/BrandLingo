import { useEffect, useRef, useState } from 'react'
import { BarController, BarElement, CategoryScale, Chart, LinearScale, Tooltip } from 'chart.js'
import { percent, type DistributionRow } from '../utils/research'

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip)
Chart.defaults.font.family = 'Ubuntu, Arial, sans-serif'

function splitLabel(label: string) {
  const words = label.split(' ')
  return words.length > 2 ? [words.slice(0, -1).join(' '), words.at(-1)!] : label
}

const colors = ['#b89254', '#bcb299', '#c5947e', '#d4b08e', '#9ea7a1']

export function DistributionChart({ id, title, rows, total, note }: {
  id: string; title: string; rows: DistributionRow[]; total: number; note: string
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const chart = useRef<Chart<'bar'> | null>(null)
  const [selected, setSelected] = useState(0)
  const row = rows[selected]

  useEffect(() => {
    if (!canvas.current) return
    const instance = new Chart(canvas.current, {
      type: 'bar',
      data: {
        labels: rows.map(({ label }) => splitLabel(label)),
        datasets: [{ data: rows.map(({ examples }) => examples.length), borderRadius: 3, backgroundColor: colors, maxBarThickness: 29 }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        events: ['mousemove', 'mouseout', 'click', 'touchstart', 'touchmove'],
        onHover(event, active) {
          const target = event.native?.target
          if (target instanceof HTMLCanvasElement) target.style.cursor = active.length ? 'pointer' : 'default'
        },
        onClick(_event, active) {
          if (active[0]) setSelected(active[0].index)
        },
        plugins: {
          tooltip: {
            displayColors: false,
            callbacks: {
              title: ([item]) => item ? rows[item.dataIndex].label : '',
              label(item) {
                const count = rows[item.dataIndex].examples.length
                return `${count} of ${total} (${percent(count, total)}%)`
              },
            },
          },
        },
        scales: {
          x: { min: 0, max: total, ticks: { stepSize: 3, color: '#5b5142' }, grid: { color: '#e8dfce' }, title: { display: true, text: 'Number of items', color: '#5b5142' } },
          y: { ticks: { color: '#372f25', autoSkip: false }, grid: { display: false } },
        },
      },
    })
    chart.current = instance
    return () => {
      instance.destroy()
      chart.current = null
    }
  }, [rows, total])

  useEffect(() => {
    if (!chart.current) return
    chart.current.data.datasets[0].backgroundColor = rows.map((_, index) => index === selected ? '#725327' : colors[index])
    chart.current.update('none')
  }, [selected, rows])

  return <section className="chart-card" aria-labelledby={`${id}-title`}>
    <div className="chart-heading">
      <div><h2 id={`${id}-title`}>{title}</h2><p>{note}</p></div>
      <span className="pill">n = {total}</span>
    </div>
    <div className="chart-layout">
      <div className="canvas-holder" style={{ height: rows.length * 39 + 65 }}>
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="chart-cats" aria-label={`Categories for ${title}`} role="group">
        {rows.map(({ label, examples }, index) => <button key={label} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index} aria-controls={`${id}-examples`}>
          <span>{label}</span><span className="chart-value">{examples.length} · {percent(examples.length, total)}%</span>
        </button>)}
      </div>
    </div>
    <div id={`${id}-examples`} className="chart-examples" aria-live="polite">
      <h3>{row.label} in the sample</h3>
      <ul>{row.examples.map((example) => <li key={example.href}><a href={example.href}>{example.label}{example.context && <small>{example.context}</small>}</a></li>)}</ul>
    </div>
  </section>
}
