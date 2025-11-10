import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QuizData } from "@/pages/Index";

interface BlockCProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const BlockC = ({ data, updateData }: BlockCProps) => {
  return (
    <div className="space-y-8">
      {/* Competitor 1 */}
      <div className="space-y-4 p-6 bg-secondary/50 rounded-lg border border-border/50">
        <h3 className="text-lg font-semibold text-gold">Конкурент 1</h3>
        
        <div className="space-y-2">
          <Label htmlFor="competitor1Url" className="text-foreground">
            Ссылка на сайт
          </Label>
          <Input
            id="competitor1Url"
            type="url"
            placeholder="https://..."
            value={data.competitor1Url || ""}
            onChange={(e) => updateData({ competitor1Url: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="competitor1Likes" className="text-foreground">
            Что вам нравится в их сайте?
          </Label>
          <Textarea
            id="competitor1Likes"
            placeholder="Например: дизайн, структура, удобство..."
            value={data.competitor1Likes || ""}
            onChange={(e) => updateData({ competitor1Likes: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="competitor1Dislikes" className="text-foreground">
            Что категорически не нравится?
          </Label>
          <Textarea
            id="competitor1Dislikes"
            placeholder="Например: слишком много текста, плохая навигация..."
            value={data.competitor1Dislikes || ""}
            onChange={(e) => updateData({ competitor1Dislikes: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>
      </div>

      {/* Competitor 2 */}
      <div className="space-y-4 p-6 bg-secondary/50 rounded-lg border border-border/50">
        <h3 className="text-lg font-semibold text-gold">Конкурент 2</h3>
        
        <div className="space-y-2">
          <Label htmlFor="competitor2Url" className="text-foreground">
            Ссылка на сайт
          </Label>
          <Input
            id="competitor2Url"
            type="url"
            placeholder="https://..."
            value={data.competitor2Url || ""}
            onChange={(e) => updateData({ competitor2Url: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="competitor2Likes" className="text-foreground">
            Что нравится?
          </Label>
          <Textarea
            id="competitor2Likes"
            placeholder="Например: быстрая загрузка, понятные цены..."
            value={data.competitor2Likes || ""}
            onChange={(e) => updateData({ competitor2Likes: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="competitor2Dislikes" className="text-foreground">
            Что не нравится?
          </Label>
          <Textarea
            id="competitor2Dislikes"
            placeholder="Например: устаревший дизайн..."
            value={data.competitor2Dislikes || ""}
            onChange={(e) => updateData({ competitor2Dislikes: e.target.value })}
            className="bg-input border-border focus:border-gold"
          />
        </div>
      </div>

      {/* Example sites */}
      <div className="space-y-2">
        <Label htmlFor="exampleSites" className="text-foreground">
          Примеры сайтов, которые вам нравятся (любых)
        </Label>
        <p className="text-sm text-muted-foreground mb-2">
          Что именно в них цепляет? (дизайн, простота, цвета, подача информации)
        </p>
        <Textarea
          id="exampleSites"
          placeholder="Например: site1.com - нравится минималистичный дизайн; site2.com - отличная подача услуг..."
          value={data.exampleSites || ""}
          onChange={(e) => updateData({ exampleSites: e.target.value })}
          className="min-h-[100px] bg-input border-border focus:border-gold"
        />
      </div>
    </div>
  );
};

export default BlockC;
