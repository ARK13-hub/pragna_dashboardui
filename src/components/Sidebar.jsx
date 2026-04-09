import { 
  Plus, 
  MessageSquare, 
  Compass, 
  Image, 
  LayoutGrid, 
  Settings,
  Sparkles,
  Clock,
  Zap
} from 'lucide-react'
import NavItem from './NavItem'
import RecentItem from './RecentItem'

const recentChats = [
  { id: 1, title: 'Project Structure & Updates' },
  { id: 2, title: 'Chatbot Development Specs' },
  { id: 3, title: 'SaaS AI Platform Architecture' },
  { id: 4, title: 'Enterprise AI Platform Design' },
  { id: 5, title: 'Chatbot Testing Update' }
]

const Sidebar = ({ onClose }) => {
  return (
    <div className="flex h-full flex-col bg-white border-r border-border">
      {/* Header */}
      <div className="p-5 pb-2">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 bg-gradient-to-br from-accent-500 to-accent-700 rounded-lg flex items-center justify-center shadow-sm">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-semibold text-gray-800 tracking-tight">AI Studio</span>
        </div>
        
        <button className="w-full flex items-center gap-2 px-3 py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 group">
          <Plus size={18} className="text-gray-500 group-hover:text-accent-600" />
          <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">New chat</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-3">
        <div className="space-y-1">
          <NavItem icon={MessageSquare} label="Chats" active />
          <NavItem icon={Compass} label="Explore" />
          <NavItem icon={Image} label="Images" />
          <NavItem icon={LayoutGrid} label="Projects" />
          <NavItem icon={Zap} label="GPTs" />
        </div>

        <div className="mt-8">
          <div className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Recents
          </div>
          <div className="space-y-1">
            {recentChats.map(chat => (
              <RecentItem key={chat.id} title={chat.title} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-7 h-7 bg-accent-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-accent-600">AR</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-700">Abdur Rahman</p>
            <p className="text-xs text-gray-400 truncate">abdur@studio.com</p>
          </div>
          <Settings size={16} className="text-gray-400" />
        </div>
      </div>
    </div>
  )
}

export default Sidebar
