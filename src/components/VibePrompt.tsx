import { MessageSquare } from "lucide-react";

interface VibePromptProps {
  prompt: string;
}

export function VibePrompt({ prompt }: VibePromptProps) {
  return (
    <div className="glass rounded-2xl border-l-4 border-l-accent p-6">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-accent">
        <MessageSquare className="h-4 w-4" />
        Vibe Prompt
      </div>
      <blockquote className="text-lg leading-relaxed text-white/90">
        &ldquo;{prompt}&rdquo;
      </blockquote>
    </div>
  );
}
