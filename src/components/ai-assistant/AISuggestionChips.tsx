import { motion } from "framer-motion";
import { Sparkles, Briefcase, Search, Users, Calendar, BarChart3, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AISuggestionChipsProps {
  onSelectSuggestion: (prompt: string) => void;
  className?: string;
}

const DEFAULT_SUGGESTIONS = [
  {
    icon: Briefcase,
    title: "إنشاء وظيفة جديدة",
    prompt: "ساعدني في إعداد مسودة وظيفة جديدة، واسألني عن التفاصيل المطلوبة.",
    color: "text-primary bg-primary/10 border-primary/15",
  },
  {
    icon: Search,
    title: "البحث عن المرشحين",
    prompt: "كيف أبحث عن المرشحين المناسبين لوظيفة محددة؟",
    color: "text-primary bg-primary/10 border-primary/15",
  },
  {
    icon: Calendar,
    title: "جدولة مقابلة تقنية",
    prompt: "ساعدني في تجهيز مقابلة، واسألني عن المرشح والموعد.",
    color: "text-primary bg-primary/10 border-primary/15",
  },
  {
    icon: BarChart3,
    title: "ملخص أداء التوظيف",
    prompt: "أعطني تحليلاً شاملاً لأداء عملية التوظيف للشهر الحالي ونسبة القبول لكل مرحلة",
    color: "text-primary bg-primary/10 border-primary/15",
  },
];

export default function AISuggestionChips({
  onSelectSuggestion,
  className,
}: AISuggestionChipsProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium px-1">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span>ابدأ بمهمة</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DEFAULT_SUGGESTIONS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={idx}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelectSuggestion(item.prompt)}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-background hover:border-primary/40 hover:bg-muted/30 text-start transition-colors group cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className={cn("p-1.5 rounded-lg shrink-0 border", item.color)}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors block">
                  {item.title}
                </span>
                <p className="text-xs leading-5 text-muted-foreground line-clamp-2 mt-1">
                  {item.prompt}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
