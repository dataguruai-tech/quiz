import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QuizData } from "@/pages/Index";

interface BlockBProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const BlockB = ({ data, updateData }: BlockBProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="idealClient" className="text-foreground">
          1. Опишите вашего идеального клиента
        </Label>
        <p className="text-sm text-muted-foreground mb-2">
          Возраст, пол, профессия, интересы, страхи
        </p>
        <Textarea
          id="idealClient"
          placeholder="Например: Мужчина/женщина 35-55 лет, владелец недвижимости премиум-класса..."
          value={data.idealClient || ""}
          onChange={(e) => updateData({ idealClient: e.target.value })}
          className="min-h-[120px] bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="clientProblem" className="text-foreground">
          2. Какую проблему или боль клиента решает ваша услуга?
        </Label>
        <Textarea
          id="clientProblem"
          placeholder="Например: Хочет эксклюзивный интерьер, но не знает где найти качественного исполнителя..."
          value={data.clientProblem || ""}
          onChange={(e) => updateData({ clientProblem: e.target.value })}
          className="min-h-[100px] bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="clientSource" className="text-foreground">
          3. Откуда ваши клиенты приходят сейчас?
        </Label>
        <Textarea
          id="clientSource"
          placeholder="Например: сарафанное радио, реклама в Instagram, поиск Яндекса, выставки..."
          value={data.clientSource || ""}
          onChange={(e) => updateData({ clientSource: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>
    </div>
  );
};

export default BlockB;
