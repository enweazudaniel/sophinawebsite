import { MapPin, Phone, Navigation, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DEFAULTS, telHref } from "@/lib/content"

// Exact pin of Sophina School on Google Maps (free, no account or API key needed).
const LAT = 6.2092263
const LNG = 6.5603047

const embedUrl = `https://maps.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${LAT},${LNG}`

type SchoolMapProps = { address1?: string; address2?: string; phone1?: string; phone2?: string; hours1?: string; hours2?: string }

export function SchoolMap({
  address1 = DEFAULTS["address-1"],
  address2 = DEFAULTS["address-2"],
  phone1 = DEFAULTS["phone-1"],
  phone2 = DEFAULTS["phone-2"],
  hours1 = DEFAULTS["hours-1"],
  hours2 = DEFAULTS["hours-2"],
}: SchoolMapProps) {
  return (
    <section className="section-padding container-premium">
      <div className="text-center mb-12">
        <h2 className="text-primary mb-4">Visit Us</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Come and see Sophina School for yourself. We would love to show you around.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8 items-stretch">
        <div className="card-elevated space-y-6 md:col-span-1">
          <div className="flex gap-3">
            <MapPin className="h-6 w-6 shrink-0 text-primary" />
            <p className="text-muted-foreground leading-relaxed">
              <span className="block font-semibold text-foreground">School Address</span>
              {address1}
              <br />
              {address2}
            </p>
          </div>
          <div className="flex gap-3">
            <Phone className="h-6 w-6 shrink-0 text-primary" />
            <p className="text-muted-foreground leading-relaxed">
              <span className="block font-semibold text-foreground">Call Us</span>
              <a href={telHref(phone1)} className="hover:underline">{phone1}</a>
              <br />
              <a href={telHref(phone2)} className="hover:underline">{phone2}</a>
            </p>
          </div>
          <div className="flex gap-3">
            <Clock className="h-6 w-6 shrink-0 text-primary" />
            <p className="text-muted-foreground leading-relaxed">
              <span className="block font-semibold text-foreground">School Hours</span>
              {hours1}
              <br />
              {hours2}
            </p>
          </div>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold py-6">
              <Navigation className="mr-2 h-5 w-5" />
              Get Directions
            </Button>
          </a>
        </div>
        <div className="md:col-span-2 min-h-[320px] overflow-hidden rounded-2xl shadow-xl">
          <iframe
            src={embedUrl}
            title="Map showing the location of Sophina School"
            className="h-full min-h-[320px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
