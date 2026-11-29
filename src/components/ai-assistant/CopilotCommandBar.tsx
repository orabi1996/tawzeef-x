import {
  Briefcase,
  CalendarCheck,
  ArrowRightLeft,
  Filter,
  MessageCircle,
  Zap,
  Sparkles,
} from "lucide-react";
import type { CopilotActionType } from "@/types/copilotActions";

interface CopilotCommandBarProps {
  onLaunch: (type: CopilotActionType) => void;
  disabled?: boolean;
}

const commands = [
  {
    type: "create_job" as CopilotActionType,
    label: "مسودة وظيفة",
    icon: Briefcase,
    color: "border-border text-foreground bg-card hover:border-primary/40 hover:bg-primary/5",
  },
  {
    type: "schedule_interview" as CopilotActionType,
    label: "تجهيز مقابلة",
    icon: CalendarCheck,
    color: "border-border text-foreground bg-card hover:border-primary/40 hover:bg-primary/5",
  },
  {
    type: "move_candidate" as CopilotActionType,
    label: "نقل مرشح",
    icon: ArrowRightLeft,
    color: "border-border text-foreground bg-card hover:border-primary/40 hover:bg-primary/5",
  },
  {
    type: "filter_candidates" as CopilotActionType,
    label: "بحث المرشحين",
    icon: Filter,
    color: "border-border text-foreground bg-card hover:border-primary/40 hover:bg-primary/5",
  },
  {
    type: "whatsapp_dispatch" as CopilotActionType,
    label: "مسودة واتساب",
    icon: MessageCircle,
    color: "border-border text-foreground bg-card hover:border-primary/40 hover:bg-primary/5",
  },
];

export default function CopilotCommandBar({ onLaunch, disabled }: CopilotCommandBarProps) {
  return (
    <div className="py-1 px-1 flex items-center gap-2 overflow-x-auto scrollbar-hide select-none" dir="rtl">
      {/* Live Copilot Badge */}
      <div className="shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-muted-foreground text-xs font-medium">
        <Zap className="w-3 h-3" />
        <span>مهام سريعة</span>
      </div>

      {/* Action Chips */}
      {commands.map((cmd) => {
        const Icon = cmd.icon;
        return (
          <button
            key={cmd.type}
            type="button"
            disabled={disabled}
            onClick={() => onLaunch(cmd.type)}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-medium transition-colors disabled:opacity-50 ${cmd.color}`}
          >
            <Icon className="w-3 h-3" />
            <span>{cmd.label}</span>
          </button>
        );
      })}
    </div>
  );
}
