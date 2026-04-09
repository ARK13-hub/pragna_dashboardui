import { MessageSquare } from 'lucide-react'

const RecentItem = ({ title }) => {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors group">
      <MessageSquare size={14} className="text-gray-400 group-hover:text-accent-500" />
      <span className="text-sm text-gray-600 group-hover:text-gray-900 truncate">{title}</span>
    </button>
  )
}

export default RecentItem
