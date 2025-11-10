import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { QuizData } from "@/pages/Index";

interface BlockDProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const specialFeaturesList = [
  "Интернет-магазин (корзина, онлайн-оплата)",
  "Блог / Статьи / Новости",
  "Фотогалерея / Портфолио (с фильтрами)",
  "Калькулятор (расчета стоимости услуг)",
  "Онлайн-запись / Система бронирования",
  "Личный кабинет для клиентов",
  "Разные языковые версии",
];

const BlockD = ({ data, updateData }: BlockDProps) => {
  const handleFeatureToggle = (feature: string) => {
    const current = data.specialFeatures || [];
    const updated = current.includes(feature)
      ? current.filter(f => f !== feature)
      : [...current, feature];
    updateData({ specialFeatures: updated });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="targetAction" className="text-foreground">
          1. Какое одно целевое действие должен совершить посетитель?
        </Label>
        <Textarea
          id="targetAction"
          placeholder="Например: Позвонить, Оставить заявку, Купить товар..."
          value={data.targetAction || ""}
          onChange={(e) => updateData({ targetAction: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="requiredPages" className="text-foreground">
          2. Какие разделы (страницы) вы считаете обязательными?
        </Label>
        <Textarea
          id="requiredPages"
          placeholder="Например: Главная, О нас, Услуги, Цены, Портфолио, Контакты..."
          value={data.requiredPages || ""}
          onChange={(e) => updateData({ requiredPages: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-4">
        <Label className="text-foreground">
          3. Нужен ли особенный функционал?
        </Label>
        <div className="space-y-3 p-6 bg-secondary/50 rounded-lg border border-border/50">
          {specialFeaturesList.map((feature) => (
            <div key={feature} className="flex items-start space-x-3">
              <Checkbox
                id={feature}
                checked={(data.specialFeatures || []).includes(feature)}
                onCheckedChange={() => handleFeatureToggle(feature)}
                className="border-gold data-[state=checked]:bg-gold data-[state=checked]:border-gold mt-1"
              />
              <label
                htmlFor={feature}
                className="text-sm text-foreground cursor-pointer leading-relaxed"
              >
                {feature}
              </label>
            </div>
          ))}
          
          <div className="mt-4 pt-4 border-t border-border/50">
            <Label htmlFor="otherFeatures" className="text-sm text-muted-foreground">
              Другое (опишите)
            </Label>
            <Textarea
              id="otherFeatures"
              placeholder="Опишите дополнительный функционал..."
              className="mt-2 bg-input border-border focus:border-gold"
              rows={2}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlockD;
