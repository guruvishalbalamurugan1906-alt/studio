
"use client";

import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bot, User, Send, Loader2, Sparkles, AlertCircle, RefreshCcw } from "lucide-react";
import { aiSymptomAssistantChat, AISymptomAssistantChatOutput } from "@/ai/flows/ai-symptom-assistant-chat";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "bot";
  content: string;
  data?: AISymptomAssistantChatOutput;
};

export default function SymptomChatPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "bot",
      content: "Hello! I'm your HealConnect Symptom Assistant. Describe how you're feeling, and I can suggest potential conditions and specialists to see. Remember, I am an AI, not a doctor."
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const result = await aiSymptomAssistantChat({ symptoms: input });
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: `Based on your description, here are some insights.`,
        data: result
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: "I'm sorry, I encountered an error analyzing your symptoms. Please try again."
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl flex flex-col overflow-hidden">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-headline text-3xl font-bold flex items-center gap-2">
              <Sparkles className="h-7 w-7 text-primary" />
              Symptom Assistant
            </h1>
            <p className="text-muted-foreground">Interactive AI guide for your health concerns</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setMessages([messages[0]])} className="rounded-full">
            <RefreshCcw className="h-4 w-4 mr-2" />
            Clear Chat
          </Button>
        </header>

        <Card className="flex-1 flex flex-col border-none shadow-sm overflow-hidden bg-white mb-6">
          <CardContent className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((m) => (
              <div key={m.id} className={cn(
                "flex gap-4",
                m.role === "user" ? "flex-row-reverse" : "flex-row"
              )}>
                <div className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center shrink-0",
                  m.role === "user" ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                )}>
                  {m.role === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                </div>
                <div className={cn(
                  "max-w-[80%] space-y-4",
                  m.role === "user" ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    m.role === "user" ? "bg-accent/5 text-foreground rounded-tr-none" : "bg-secondary text-foreground rounded-tl-none"
                  )}>
                    {m.content}
                  </div>

                  {m.data && (
                    <div className="space-y-4">
                      <div className="bg-white border rounded-2xl p-4 shadow-sm space-y-4">
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                            Potential Considerations
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {m.data.potentialConditions.map((c) => (
                              <span key={c} className="bg-primary/5 text-primary text-xs px-2.5 py-1 rounded-full font-medium border border-primary/10">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-xs uppercase tracking-wider text-muted-foreground mb-2">
                            Recommended Specialists
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {m.data.recommendedSpecialties.map((s) => (
                              <span key={s} className="bg-accent/5 text-accent text-xs px-2.5 py-1 rounded-full font-medium border border-accent/10">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-3 text-xs text-amber-800">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <p className="italic leading-snug">{m.data.disclaimer}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="bg-secondary rounded-2xl rounded-tl-none p-4 flex items-center gap-3">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  <span className="text-sm font-medium">HealConnect is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </CardContent>
          <div className="p-4 bg-white border-t">
            <form 
              onSubmit={handleSubmit}
              className="flex items-end gap-3"
            >
              <Textarea 
                placeholder="Describe your symptoms (e.g., I have a sharp headache and sensitivity to light)..."
                className="min-h-[80px] bg-background border-none shadow-none focus-visible:ring-1 focus-visible:ring-primary transition-all resize-none rounded-2xl"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={!input.trim() || loading}
                className="h-12 w-12 shrink-0 rounded-2xl bg-primary hover:bg-primary/90 transition-all shadow-md active:scale-95"
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
            <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-widest font-bold">
              Powered by HealConnect GenAI Core
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}
