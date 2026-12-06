import { MessageCircle } from "lucide-react"

// Floating "Chat with us" button on every page. The number is changed from the bot with /set whatsapp 234...
export function WhatsAppButton({ number }: { number: string }) {
  const digits = number.replace(/\D/g, "")
  if (!digits) return null
  const text = encodeURIComponent("Hello Sophina School, I would like to ask about admission.")
  return (
    <a
      href={`https://wa.me/${digits}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sophina School on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  )
}
