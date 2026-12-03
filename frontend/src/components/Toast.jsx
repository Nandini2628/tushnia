import { CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fade-up">
      <div className="flex items-center gap-2.5 rounded-xl border border-beige-200 bg-ink-900 px-4 py-3 text-sm font-medium text-white shadow-soft">
        {toast.type === 'info' ? (
          <Info className="h-4 w-4 text-blush-300" />
        ) : (
          <CheckCircle2 className="h-4 w-4 text-blush-300" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  )
}
