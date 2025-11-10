import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QuizData } from "@/pages/Index";

interface BlockAProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const BlockA = ({ data, updateData }: BlockAProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="businessDescription" className="text-foreground">
          1. Опишите ваш бизнес в 2-3 предложениях
        </Label>
        <Textarea
          id="businessDescription"
          placeholder="Например: Мы занимаемся производством и монтажом гипсовой лепнины премиум-класса..."
          value={data.businessDescription || ""}
          onChange={(e) => updateData({ businessDescription: e.target.value })}
          className="min-h-[100px] bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mainGoal" className="text-foreground">
          2. Какова главная цель создания сайта?
        </Label>
        <Textarea
          id="mainGoal"
          placeholder="Например: привлечь новых клиентов, создать имидж серьезной компании..."
          value={data.mainGoal || ""}
          onChange={(e) => updateData({ mainGoal: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mainServices" className="text-foreground">
          3. Перечислите ваши 3-5 основных услуг или категорий продуктов
        </Label>
        <Textarea
          id="mainServices"
          placeholder="Например: 1. Гипсовая лепнина, 2. Колонны, 3. Карнизы..."
          value={data.mainServices || ""}
          onChange={(e) => updateData({ mainServices: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="mostProfitable" className="text-foreground">
          4. Какая услуга приносит больше всего денег?
        </Label>
        <Input
          id="mostProfitable"
          placeholder="Например: Изготовление колонн на заказ"
          value={data.mostProfitable || ""}
          onChange={(e) => updateData({ mostProfitable: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="uniqueness" className="text-foreground">
          5. Что делает вас уникальным? Почему клиенты выбирают именно вас?
        </Label>
        <Textarea
          id="uniqueness"
          placeholder="Например: даем гарантию 5 лет, используем только премиум материалы..."
          value={data.uniqueness || ""}
          onChange={(e) => updateData({ uniqueness: e.target.value })}
          className="min-h-[100px] bg-input border-border focus:border-gold"
        />
      </div>
    </div>
  );
};

export default BlockA;
