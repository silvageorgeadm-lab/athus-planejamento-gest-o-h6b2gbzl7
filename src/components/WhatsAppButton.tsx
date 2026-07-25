import { MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '5562991853610'
const WHATSAPP_MESSAGE = 'Olá! Gostaria de saber mais sobre os serviços da Athus.'

export function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 left-5 z-50 flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 group"
    >
      <MessageCircle className="h-7 w-7 text-white" strokeWidth={2.5} />
      <span className="absolute right-full mr-3 whitespace-nowrap rounded-md bg-black/80 px-3 py-1.5 text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Fale conosco
      </span>
    </a>
  )
}
