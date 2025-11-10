import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { QuizData } from "@/pages/Index";
import { Input } from "@/components/ui/input";

interface BlockEProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const siteVibeOptions = [
  ["Современный", "Классический (Консервативный)"],
  ["Дорогой (Премиум)", "Доступный (Народный)"],
  ["Серьезный (Деловой)", "Дружелюбный (Неформальный, теплый)"],
  ["Яркий (Энергичный)", "Спокойный (Минималистичный)"],
];

const BlockE = ({ data, updateData }: BlockEProps) => {
  const handleVibeToggle = (vibe: string) => {
    const current = data.siteVibe || [];
    const updated = current.includes(vibe)
      ? current.filter(v => v !== vibe)
      : [...current, vibe];
    updateData({ siteVibe: updated });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label className="text-foreground">
          1. Есть ли у вас логотип, фирменные цвета, шрифты?
        </Label>
        <RadioGroup
          value={data.hasBranding || ""}
          onValueChange={(value) => updateData({ hasBranding: value })}
          className="space-y-3"
        >
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="full" id="branding-full" className="border-gold text-gold" />
            <label htmlFor="branding-full" className="text-foreground cursor-pointer flex-1">
              Да, всё есть в хорошем качестве
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="logo-only" id="branding-logo" className="border-gold text-gold" />
            <label htmlFor="branding-logo" className="text-foreground cursor-pointer flex-1">
              Есть только логотип
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="none" id="branding-none" className="border-gold text-gold" />
            <label htmlFor="branding-none" className="text-foreground cursor-pointer flex-1">
              Нет, нужно разработать
            </label>
          </div>
        </RadioGroup>

        {data.hasBranding === "full" && (
          <div className="space-y-2 ml-4">
            <Label htmlFor="brandingFiles" className="text-sm text-muted-foreground">
              Комментарий к файлам фирменного стиля
            </Label>
            <Textarea
              id="brandingFiles"
              placeholder="Опишите какие файлы у вас есть или приложите их к письму..."
              value={data.brandingFiles || ""}
              onChange={(e) => updateData({ brandingFiles: e.target.value })}
              className="bg-input border-border focus:border-gold"
              rows={2}
            />
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Label className="text-foreground">
          2. Какое настроение должен производить сайт? (Выберите 2-3)
        </Label>
        <div className="space-y-4 p-6 bg-secondary/50 rounded-lg border border-border/50">
          {siteVibeOptions.map((pair, index) => (
            <div key={index} className="space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pair.map((vibe) => (
                  <div key={vibe} className="flex items-start space-x-3 p-3 bg-background/50 rounded border border-border/30">
                    <Checkbox
                      id={vibe}
                      checked={(data.siteVibe || []).includes(vibe)}
                      onCheckedChange={() => handleVibeToggle(vibe)}
                      className="border-gold data-[state=checked]:bg-gold data-[state=checked]:border-gold mt-1"
                    />
                    <label
                      htmlFor={vibe}
                      className="text-sm text-foreground cursor-pointer leading-relaxed flex-1"
                    >
                      {vibe}
                    </label>
                  </div>
                ))}
              </div>
              {index < siteVibeOptions.length - 1 && (
                <div className="h-px bg-border/50 my-2" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-foreground">
          3. Кто будет готовить тексты и фото/видео для сайта?
        </Label>
        <RadioGroup
          value={data.contentSource || ""}
          onValueChange={(value) => updateData({ contentSource: value })}
          className="space-y-3"
        >
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="ready" id="content-ready" className="border-gold text-gold" />
            <label htmlFor="content-ready" className="text-foreground cursor-pointer flex-1">
              У меня всё есть, пришлю готовые материалы
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="copywriting" id="content-copy" className="border-gold text-gold" />
            <label htmlFor="content-copy" className="text-foreground cursor-pointer flex-1">
              Помощь с написанием текстов (копирайтинг)
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="photo" id="content-photo" className="border-gold text-gold" />
            <label htmlFor="content-photo" className="text-foreground cursor-pointer flex-1">
              Помощь с подбором/покупкой фото
            </label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-4">
        <Label className="text-foreground">
          4. Есть ли у вас домен и хостинг?
        </Label>
        <RadioGroup
          value={data.hasDomain || ""}
          onValueChange={(value) => updateData({ hasDomain: value })}
          className="space-y-3"
        >
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="yes" id="domain-yes" className="border-gold text-gold" />
            <label htmlFor="domain-yes" className="text-foreground cursor-pointer flex-1">
              Да, есть
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="no" id="domain-no" className="border-gold text-gold" />
            <label htmlFor="domain-no" className="text-foreground cursor-pointer flex-1">
              Нет, нужна помощь в регистрации
            </label>
          </div>
        </RadioGroup>

        {data.hasDomain === "yes" && (
          <div className="space-y-2 ml-4">
            <Label htmlFor="domainName" className="text-sm text-muted-foreground">
              Укажите домен
            </Label>
            <Input
              id="domainName"
              placeholder="например: mysite.ru"
              value={data.domainName || ""}
              onChange={(e) => updateData({ domainName: e.target.value })}
              className="bg-input border-border focus:border-gold"
            />
          </div>
        )}
      </div>

      <div className="space-y-4">
        <Label className="text-foreground">
          5. Ориентировочный бюджет проекта
        </Label>
        <RadioGroup
          value={data.budget || ""}
          onValueChange={(value) => updateData({ budget: value })}
          className="space-y-3"
        >
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="30k" id="budget-30k" className="border-gold text-gold" />
            <label htmlFor="budget-30k" className="text-foreground cursor-pointer flex-1">
              До 30 000 руб.
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="30-50k" id="budget-30-50k" className="border-gold text-gold" />
            <label htmlFor="budget-30-50k" className="text-foreground cursor-pointer flex-1">
              30 000 – 50 000 руб.
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="50-100k" id="budget-50-100k" className="border-gold text-gold" />
            <label htmlFor="budget-50-100k" className="text-foreground cursor-pointer flex-1">
              50 000 – 100 000 руб.
            </label>
          </div>
          <div className="flex items-center space-x-3 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:border-gold/50 transition-colors">
            <RadioGroupItem value="100k+" id="budget-100k+" className="border-gold text-gold" />
            <label htmlFor="budget-100k+" className="text-foreground cursor-pointer flex-1">
              Более 100 000 руб.
            </label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="deadline" className="text-foreground">
          6. Есть ли желаемый срок запуска сайта?
        </Label>
        <Input
          id="deadline"
          placeholder="Например: нужно к выставке 15 марта"
          value={data.deadline || ""}
          onChange={(e) => updateData({ deadline: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactPerson" className="text-foreground">
          7. Кто главное контактное лицо для принятия решений?
        </Label>
        <Input
          id="contactPerson"
          placeholder="ФИО и должность"
          value={data.contactPerson || ""}
          onChange={(e) => updateData({ contactPerson: e.target.value })}
          className="bg-input border-border focus:border-gold"
        />
      </div>
    </div>
  );
};

export default BlockE;
