import MainLayout from '../layouts/MainLayout'
import SuggestionCard from '../components/SuggestionCard'
import ModeToggle from '../components/ModeToggle'
import InputArea from '../components/InputArea'
import { 
  Image, 
  Music, 
  HelpCircle, 
  Sun, 
  PenTool,
  Activity,
  Sparkles
} from 'lucide-react'

const suggestions = [
  { icon: Image, title: 'Create image', description: 'Generate visuals from text', color: 'from-indigo-500 to-indigo-600' },
  { icon: Activity, title: 'Follow IPL', description: 'Live scores & updates', color: 'from-emerald-500 to-emerald-600' },
  { icon: Music, title: 'Create music', description: 'AI-generated tracks', color: 'from-purple-500 to-purple-600' },
  { icon: HelpCircle, title: 'Help me learn', description: 'Tutoring & explanations', color: 'from-blue-500 to-blue-600' },
  { icon: Sun, title: 'Boost my day', description: 'Motivation & insights', color: 'from-amber-500 to-amber-600' },
  { icon: PenTool, title: 'Write anything', description: 'Drafts & copywriting', color: 'from-rose-500 to-rose-600' },
]

const HomePage = () => {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-1.5 border border-border shadow-premium-sm mb-6">
            <Sparkles size={14} className="text-accent-500" />
            <span className="text-xs font-medium text-gray-600">AI-powered assistant</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-3">
            Hi Abdur Rahman,
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-medium">
            where should we start?
          </p>
          <p className="text-gray-500 mt-2 max-w-md mx-auto">
            Explore, create, or ask anything — I'm here to help.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center mb-10">
          <ModeToggle />
        </div>

        {/* Suggestion Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-12">
          {suggestions.map((suggestion, idx) => (
            <SuggestionCard key={idx} {...suggestion} />
          ))}
        </div>

        {/* Input Area */}
        <InputArea />

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-xs text-gray-400">
            Powered by advanced AI · Responses may vary · <span className="underline cursor-pointer hover:text-gray-500">Privacy</span>
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

export default HomePage
