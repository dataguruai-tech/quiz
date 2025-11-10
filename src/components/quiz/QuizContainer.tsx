import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import QuizProgress from "./QuizProgress";
import BlockA from "./blocks/BlockA";
import BlockB from "./blocks/BlockB";
import BlockC from "./blocks/BlockC";
import BlockD from "./blocks/BlockD";
import BlockE from "./blocks/BlockE";
import ContactBlock from "./blocks/ContactBlock";
import { QuizData } from "@/pages/Index";

interface QuizContainerProps {
  onComplete: (data: QuizData) => void;
}

const QuizContainer = ({ onComplete }: QuizContainerProps) => {
  const [currentBlock, setCurrentBlock] = useState(0);
  const [formData, setFormData] = useState<Partial<QuizData>>({});
  const [direction, setDirection] = useState<"forward" | "backward">("forward");

  const blocks = [
    { title: "О Вашем Бизнесе", subtitle: "Стратегия", component: BlockA },
    { title: "О Ваших Клиентах", subtitle: "Аудитория", component: BlockB },
    { title: "О Конкурентах", subtitle: "Референсы", component: BlockC },
    { title: "О Будущем Сайте", subtitle: "Функционал", component: BlockD },
    { title: "О Дизайне", subtitle: "Контент", component: BlockE },
    { title: "Контактная информация", subtitle: "Финальный шаг", component: ContactBlock },
  ];

  const CurrentBlockComponent = blocks[currentBlock].component;

  const handleNext = () => {
    if (currentBlock < blocks.length - 1) {
      setDirection("forward");
      setCurrentBlock(currentBlock + 1);
    } else {
      onComplete(formData as QuizData);
    }
  };

  const handleBack = () => {
    if (currentBlock > 0) {
      setDirection("backward");
      setCurrentBlock(currentBlock - 1);
    }
  };

  const updateFormData = (data: Partial<QuizData>) => {
    setFormData({ ...formData, ...data });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-gold bg-clip-text text-transparent mb-2">
            LuxGyps Business Quiz
          </h1>
          <p className="text-muted-foreground">Анкета для разработки сайта</p>
        </div>

        {/* Progress */}
        <QuizProgress current={currentBlock + 1} total={blocks.length} />

        {/* Content Card */}
        <div 
          className={`bg-card border border-border rounded-2xl p-8 shadow-elegant mb-6 ${
            direction === "forward" ? "animate-slide-in-right" : "animate-slide-in-left"
          }`}
          key={currentBlock}
        >
          {/* Block Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-gold font-bold text-2xl">
                {String.fromCharCode(65 + currentBlock)}
              </span>
              <h2 className="text-2xl font-semibold text-foreground">
                {blocks[currentBlock].title}
              </h2>
            </div>
            <p className="text-gold text-sm tracking-wider uppercase">
              {blocks[currentBlock].subtitle}
            </p>
          </div>

          {/* Block Content */}
          <CurrentBlockComponent 
            data={formData} 
            updateData={updateFormData}
          />
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center gap-4">
          <Button
            onClick={handleBack}
            disabled={currentBlock === 0}
            variant="outline"
            size="lg"
            className="border-gold/30 hover:border-gold hover:bg-gold/10"
          >
            <ChevronLeft className="mr-2 h-5 w-5" />
            Назад
          </Button>

          <div className="text-sm text-muted-foreground">
            {currentBlock + 1} / {blocks.length}
          </div>

          <Button
            onClick={handleNext}
            size="lg"
            className="bg-gradient-gold hover:shadow-gold text-primary-foreground font-semibold"
          >
            {currentBlock === blocks.length - 1 ? "Отправить" : "Далее"}
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuizContainer;
