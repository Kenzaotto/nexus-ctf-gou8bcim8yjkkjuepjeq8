import React, { useState, useMemo } from 'react';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { operations, OperationKey } from '@/lib/toolkit-operations';
import { toast } from 'sonner';
import { Copy, ArrowRight } from 'lucide-react';
export function HackerToolkit() {
  const [input, setInput] = useState('');
  const [selectedOp, setSelectedOp] = useState<OperationKey>('to-base64');
  const output = useMemo(() => {
    if (!input || !selectedOp) return '';
    return operations[selectedOp].function(input);
  }, [input, selectedOp]);
  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success('Output copied to clipboard!');
  };
  return (
    <SheetContent className="w-[400px] sm:w-[540px] bg-background/80 backdrop-blur-sm border-electric-blue/50 text-foreground">
      <SheetHeader>
        <SheetTitle className="text-2xl text-electric-blue font-mono">Hacker's Toolkit</SheetTitle>
        <SheetDescription className="text-muted-foreground">
          A lite version of CyberChef for common CTF operations.
        </SheetDescription>
      </SheetHeader>
      <div className="grid gap-4 py-4">
        <div className="space-y-2">
          <label htmlFor="toolkit-input" className="text-sm font-medium text-electric-blue/80">Input</label>
          <Textarea
            id="toolkit-input"
            placeholder="Paste your data here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[150px] bg-secondary/50 border-electric-blue/30 focus:ring-electric-blue focus:border-electric-blue font-mono"
          />
        </div>
        <div className="flex items-center gap-4">
          <Select value={selectedOp} onValueChange={(v) => setSelectedOp(v as OperationKey)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select an operation" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(operations).map(([key, op]) => (
                <SelectItem key={key} value={key}>{op.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ArrowRight className="w-6 h-6 text-electric-blue" />
        </div>
        <div className="space-y-2">
          <label htmlFor="toolkit-output" className="text-sm font-medium text-cyber-green/80">Output</label>
          <div className="relative">
            <Textarea
              id="toolkit-output"
              value={output}
              readOnly
              className="min-h-[150px] bg-secondary/50 border-cyber-green/30 font-mono"
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
              onClick={handleCopyToClipboard}
              disabled={!output}
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </SheetContent>
  );
}