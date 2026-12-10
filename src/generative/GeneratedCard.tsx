import { defineRegistry, JSONUIProvider, Renderer } from '@json-render/react'
import { catalog, parseUISpec } from './catalog'


const tones = {
  neutral: 'bg-gray-200 text-gray-950',
  success: 'bg-emerald-100 text-emerald-900',
  warning: 'bg-amber-100 text-amber-900',
}

const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) => (
      <section className="rounded-lg border border-gray-300 bg-gray-50 p-6 font-sans text-gray-950">
        <h2 className="font-display text-3xl italic text-primary-600">{props.title}</h2>
        <div className="mt-2 space-y-2">{children}</div>
      </section>
    ),
    Text: ({ props }) => <p className="text-sm text-gray-600">{props.text}</p>,
    Status: ({ props }) => (
      <p className={`inline-block rounded-full px-2.5 py-1 text-sm font-medium ${tones[props.tone]}`}>{props.label}</p>
    ),
  },
})

export function GeneratedCard({ source }: { source: string }) {
  let spec
  try {
    spec = parseUISpec(source)
  } catch (error) {
    return <p role="alert">{error instanceof Error ? error.message : 'Unable to read the specification.'}</p>
  }

  return (
    <JSONUIProvider registry={registry}>
      <Renderer spec={spec} registry={registry} />
    </JSONUIProvider>
  )
}
