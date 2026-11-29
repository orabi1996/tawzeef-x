import React from "react";
import { PanelRight, Plus, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface AIChatHeaderProps {
  onClearChat: () => void;
  messageCount: number;
  isStreaming?: boolean;
  onToggleSidebar?: () => void;
  sidebarOpen?: boolean;
  children?: React.ReactNode;
}

export default function AIChatHeader({
  onClearChat,
  messageCount,
  isStreaming = false,
  onToggleSidebar,
  sidebarOpen = false,
  children,
}: AIChatHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-3 sm:px-5 border-b border-border bg-background shrink-0">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`shrink-0 w-9 h-9 rounded-xl transition-colors ${
                    sidebarOpen ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/80"
                  }`}
                  onClick={onToggleSidebar}
                  aria-label="سجل المحادثات"
                >
                  <PanelRight className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-xs">
                {sidebarOpen ? "إخفاء سجل المحادثات" : "عرض سجل المحادثات"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}

        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground ">
            <span className="text-xl font-bold" aria-hidden="true">X</span>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-bold text-foreground">Agent X</h2>
          </div>
          <p className="text-[11px] text-muted-foreground line-clamp-1">
            {isStreaming ? (
              <span className="text-primary font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                جاري معالجة الطلب...
              </span>
            ) : (
              "مساحة العمل الذكية · Tawzeef-X"
            )}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        {children}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                onClick={onClearChat}
                disabled={isStreaming}
                className="h-8 px-3 text-xs gap-1.5 rounded-lg border-border hover:bg-muted transition-all font-bold"
              >
                <Plus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">محادثة جديدة</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent className="text-xs">بدء محادثة جديدة</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
