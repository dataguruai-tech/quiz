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
    
    // Generate Markdown content
    const markdown = generateMarkdown(data);
    
    try {
      // Here we'll send to edge function later
      // For now, simulate sending
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Quiz Results:", markdown);
      
      setIsSent(true);
      toast({
        title: "Анкета отправлена!",
        description: "Спасибо за заполнение. Мы свяжемся с вами в ближайшее время.",
      });
    } catch (error) {
      toast({
        title: "Ошибка отправки",
        description: "Пожалуйста, попробуйте еще раз.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  const generateMarkdown = (data: QuizData): string => {
    return `# Анкета для разработки сайта LuxGyps

## Контактная информация
- **Имя:** ${data.clientName}
- **Email:** ${data.clientEmail}
- **Телефон:** ${data.clientPhone}

---

## Блок A: О Бизнесе (Стратегия)

### 1. Описание бизнеса
${data.businessDescription}

### 2. Главная цель сайта
${data.mainGoal}

### 3. Основные услуги
${data.mainServices}

### 4. Самая прибыльная услуга
${data.mostProfitable}

### 5. Уникальность
${data.uniqueness}

---

## Блок Б: О Клиентах (Аудитория)

### 1. Идеальный клиент
${data.idealClient}

### 2. Проблема клиента
${data.clientProblem}

### 3. Источник клиентов
${data.clientSource}

---

## Блок В: О Конкурентах (Референсы)

### Конкурент 1
- **URL:** ${data.competitor1Url}
- **Нравится:** ${data.competitor1Likes}
- **Не нравится:** ${data.competitor1Dislikes}

### Конкурент 2
- **URL:** ${data.competitor2Url}
- **Нравится:** ${data.competitor2Likes}
- **Не нравится:** ${data.competitor2Dislikes}

### Примеры сайтов
${data.exampleSites}

---

## Блок Г: О Будущем Сайте (Функционал)

### 1. Целевое действие
${data.targetAction}

### 2. Обязательные разделы
${data.requiredPages}

### 3. Специальные функции
${data.specialFeatures.join(', ')}

---

## Блок Д: О Дизайне (Контент)

### 1. Фирменный стиль
${data.hasBranding}
${data.brandingFiles}

### 2. Настроение сайта
${data.siteVibe.join(', ')}

### 3. Контент
${data.contentSource}

---

## Блок Е: Организационные вопросы

### 1. Домен
${data.hasDomain}
${data.domainName ? `Домен: ${data.domainName}` : ''}

### 2. Бюджет
${data.budget}

### 3. Срок запуска
${data.deadline}

### 4. Контактное лицо
${data.contactPerson}

---

*Анкета заполнена через LuxGyps Business Quiz*
`;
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
            <p>Квочкин В.А. — Web-дизайнер / Маркетолог</p>
            <p className="text-gold">data.guru.ai@gmail.com • +7 977-463-86-15</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
