import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import { QuizData } from "@/pages/Index";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface QuizResultsProps {
  data: QuizData;
  onRestart: () => void;
}

const QuizResults = ({ data, onRestart }: QuizResultsProps) => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { toast } = useToast();

  const sendResults = async () => {
    setIsSending(true);
    
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-quiz-results`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Ошибка отправки");
      }

      const result = await response.json();
      console.log("Quiz sent successfully:", result);
      
      setIsSent(true);
      toast({
        title: "Анкета отправлена!",
        description: "Спасибо за заполнение. Мы свяжемся с вами в ближайшее время.",
      });
    } catch (error: any) {
      console.error("Error sending quiz:", error);
      toast({
        title: "Ошибка отправки",
        description: error.message || "Пожалуйста, попробуйте еще раз.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-2xl w-full">
        <div className="text-center space-y-8">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gold/20 rounded-full blur-2xl" />
              <CheckCircle2 className="w-24 h-24 text-gold relative" />
            </div>
          </div>

          {/* Content Card */}
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-elegant">
            <h2 className="text-3xl font-semibold text-foreground mb-4">
              {isSent ? "Анкета успешно отправлена!" : "Спасибо за заполнение!"}
            </h2>
            
            <p className="text-muted-foreground mb-8">
              {isSent 
                ? "Ваши ответы были отправлены на data.guru.ai@gmail.com. Мы свяжемся с вами в ближайшее время для обсуждения вашего проекта."
                : "Ваши ответы готовы к отправке. Нажмите кнопку ниже, чтобы отправить анкету на почту."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isSent && (
                <Button
                  onClick={sendResults}
                  disabled={isSending}
                  size="lg"
                  className="bg-gradient-gold hover:shadow-gold text-primary-foreground font-semibold"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Отправка...
                    </>
                  ) : (
                    "Отправить анкету"
                  )}
                </Button>
              )}
              
              <Button
                onClick={onRestart}
                variant="outline"
                size="lg"
                className="border-gold/30 hover:border-gold hover:bg-gold/10"
              >
                Заполнить заново
              </Button>
            </div>
          </div>

          {/* Contact info */}
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Слава — Web-дизайнер / Маркетолог</p>
            <p className="text-gold">data.guru.ai@gmail.com • +7 977-463-86-15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
