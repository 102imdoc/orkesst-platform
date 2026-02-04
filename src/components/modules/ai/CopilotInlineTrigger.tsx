
"use client"

import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface CopilotInlineTriggerProps {
    prompt: string;
    context?: any;
    label?: string;
    compact?: boolean;
}

export function CopilotInlineTrigger({ prompt, context, label, compact = false }: CopilotInlineTriggerProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
                group flex items-center gap-1.5 
                ${compact ? 'p-1' : 'px-2 py-1'} 
                rounded-md 
                bg-violet-500/10 hover:bg-violet-500/20 
                border border-violet-500/20 hover:border-violet-500/40 
                transition-all cursor-pointer
            `}
            onClick={() => {
                // In a real implementation, this would trigger the global CopilotWidget via Context or Event
                console.log("Trigger Copilot with:", prompt, context);
                alert("Copilot Triggered (Mock): " + prompt);
            }}
        >
            <Sparkles size={compact ? 12 : 14} className="text-violet-400 group-hover:text-violet-300 group-hover:rotate-12 transition-transform" />
            {label && (
                <span className="text-[10px] font-medium text-violet-300 group-hover:text-violet-200">
                    {label}
                </span>
            )}
        </motion.button>
    );
}
