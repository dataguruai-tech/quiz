import { Button } from "@/components/ui/button";

interface QuizIntroProps {
  onStart: () => void;
}

const QuizIntro = ({ onStart }: QuizIntroProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-3xl w-full">
        <div className="text-center space-y-8">
          {/* Logo/Title with shine effect */}
          <div className="relative">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-gold bg-clip-text text-transparent animate-shine bg-[length:200%_auto]">
              LuxGyps
            </h1>
            <p className="text-gold text-sm tracking-[0.3em] uppercase mt-2">Business Quiz</p>
          </div>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold" />
            <div className="h-1 w-1 rounded-full bg-gold" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold" />
          </div>

          {/* Content Card */}
          <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-elegant">
            <h2 className="text-3xl font-semibold text-foreground mb-4">
              Анкета для разработки сайта
            </h2>
            
            <div className="text-muted-foreground space-y-4 text-left mb-8">
              <p className="text-lg">
                Здравствуйте!
              </p>
              <p>
                Меня зовут <span className="text-gold font-semibold">Квочкин В.А</span>, 
                я буду вашим партнером в создании нового сайта.
              </p>
              <p>
                Чтобы наш будущий сайт не просто «был в интернете», а <span className="text-foreground font-medium">работал на ваш бизнес</span>, 
                привлекал клиентов и приносил прибыль, мне необходимо сперва погрузиться в вашу экспертизу.
              </p>
              <p>
                Эта анкета — самый быстрый и эффективный способ для меня получить нужные знания. 
                Ее заполнение займет у вас <span className="text-gold">30-40 минут</span>, 
                и это сэкономит нам недели согласований в будущем.
              </p>
            </div>

            <Button
              onClick={onStart}
              size="lg"
              className="w-full md:w-auto bg-gradient-gold hover:shadow-gold text-primary-foreground font-semibold text-lg px-12 py-6 transition-all duration-300 hover:scale-105"
            >
              Начать заполнение
            </Button>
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

export default QuizIntro;
