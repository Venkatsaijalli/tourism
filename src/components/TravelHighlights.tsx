import { Compass, Landmark, Sun, Umbrella, Train } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export function TravelHighlights() {
  const items = [
    { icon: <Compass className="h-6 w-6 text-primary-600" />, title: 'Safe routes', desc: 'Avoid risky zones with live geofencing' },
    { icon: <Landmark className="h-6 w-6 text-primary-600" />, title: 'Top sights', desc: 'Curated places with safety ratings' },
    { icon: <Train className="h-6 w-6 text-primary-600" />, title: 'Smart transit', desc: 'Cost‑aware transport suggestions' },
    { icon: <Umbrella className="h-6 w-6 text-primary-600" />, title: 'Weather aware', desc: 'Plan by season and crowd levels' },
    { icon: <Sun className="h-6 w-6 text-primary-600" />, title: 'Local tips', desc: 'Blogs, FAQs and regional advice' }
  ]

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {items.map((f, i) => (
            <Card key={i} className="p-5 text-center card-hover">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                {f.icon}
              </div>
              <p className="text-sm font-semibold text-gray-900">{f.title}</p>
              <p className="mt-1 text-sm text-gray-600">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


