import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Coffee, Bus, ShoppingBag, Zap, Film, Edit3, Trash2 } from "lucide-react"
import { Button } from "../components/ui/Button"
import { cn } from "../lib/utils"

const transactionsData = [
  {
    dateGroup: "Today",
    items: [
      { id: 1, merchant: "Starbucks", category: "Food", icon: Coffee, color: "bg-orange-100 text-orange-600", amount: -450, time: "9:20 AM" },
      { id: 2, merchant: "Uber", category: "Transport", icon: Bus, color: "bg-emerald-100 text-emerald-600", amount: -290, time: "8:45 AM" },
    ]
  },
  {
    dateGroup: "Yesterday",
    items: [
      { id: 3, merchant: "Amazon", category: "Shopping", icon: ShoppingBag, color: "bg-blue-100 text-blue-600", amount: -1299, time: "4:30 PM" },
      { id: 4, merchant: "Electricity Bill", category: "Bills", icon: Zap, color: "bg-amber-100 text-amber-600", amount: -2450, time: "11:00 AM" },
      { id: 5, merchant: "Swiggy", category: "Food", icon: Coffee, color: "bg-orange-100 text-orange-600", amount: -650, time: "1:15 PM" },
    ]
  },
  {
    dateGroup: "March 28",
    items: [
      { id: 6, merchant: "Netflix", category: "Entertainment", icon: Film, color: "bg-purple-100 text-purple-600", amount: -499, time: "10:00 AM" },
      { id: 7, merchant: "Salary", category: "Income", icon: ShoppingBag, color: "bg-gray-100 text-gray-900", amount: 82000, time: "9:00 AM" },
      { id: 8, merchant: "Zomato", category: "Food", icon: Coffee, color: "bg-orange-100 text-orange-600", amount: -320, time: "8:30 PM" },
    ]
  }
]

const filters = ["All", "Food", "Transport", "Shopping", "Bills", "Entertainment"]

export function Transactions() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [search, setSearch] = useState("")
  const [selectedTx, setSelectedTx] = useState<any>(null)

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="p-6 pb-2 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h1 className="text-[28px] font-bold text-gray-900 mb-6">Transactions</h1>
        
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 mb-4">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={cn(
                "px-4 py-2 rounded-full whitespace-nowrap text-[14px] font-semibold transition-colors",
                activeFilter === f 
                  ? "bg-indigo-600 text-white" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-100 text-gray-900 rounded-[14px] h-12 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-600/20 transition-all placeholder:text-gray-500 font-medium"
          />
        </div>
      </div>

      <div className="flex-1 p-6 pt-2 space-y-6">
        {transactionsData.map((group) => (
          <div key={group.dateGroup}>
            <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-4">
              {group.dateGroup}
            </h3>
            <div className="space-y-4">
              {group.items.map((tx) => (
                <div 
                  key={tx.id} 
                  onClick={() => setSelectedTx(tx)}
                  className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 p-2 -mx-2 rounded-[16px] transition-colors"
                >
                  <div className={`w-12 h-12 rounded-[14px] flex items-center justify-center shrink-0 ${tx.color}`}>
                    <tx.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[16px] font-bold text-gray-900 leading-tight mb-1">{tx.merchant}</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wide">
                      {tx.category}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-[16px] font-bold tabular-nums",
                      tx.amount < 0 ? "text-gray-900" : "text-emerald-500"
                    )}>
                      {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString()}
                    </p>
                    <p className="text-[12px] text-gray-400 font-semibold mt-1">{tx.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="h-[1px] bg-gray-100 mt-6" />
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedTx && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTx(null)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[24px] z-50 p-6 pb-12 shadow-[0_-8px_32px_rgba(0,0,0,0.1)]"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8" />
              
              <div className="flex flex-col items-center mb-8">
                <div className={`w-16 h-16 rounded-[20px] flex items-center justify-center mb-4 ${selectedTx.color}`}>
                  <selectedTx.icon size={32} />
                </div>
                <h2 className="text-[22px] font-bold text-gray-900 mb-2">{selectedTx.merchant}</h2>
                <div className="text-[32px] font-bold text-indigo-600 tabular-nums">
                  {selectedTx.amount > 0 ? '+' : ''}₹{Math.abs(selectedTx.amount).toLocaleString()}
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Date</span>
                  <span className="text-gray-900 font-semibold">{selectedTx.time}, Today</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Category</span>
                  <span className="text-gray-900 font-semibold">{selectedTx.category}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Payment method</span>
                  <span className="text-gray-900 font-semibold">HDFC UPI ending in 4022</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-500 font-medium">Note</span>
                  <span className="text-gray-400 italic font-medium">Add note...</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 gap-2 border-gray-200 text-gray-700">
                  <Edit3 size={18} /> Edit
                </Button>
                <Button variant="destructive" className="flex-1 gap-2 bg-red-50 text-red-600 hover:bg-red-100">
                  <Trash2 size={18} /> Delete
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
