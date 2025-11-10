import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QuizData } from "@/pages/Index";
import { Mail, Phone, User } from "lucide-react";

interface ContactBlockProps {
  data: Partial<QuizData>;
  updateData: (data: Partial<QuizData>) => void;
}

const ContactBlock = ({ data, updateData }: ContactBlockProps) => {
  return (
    <div className="space-y-6">
      <p className="text-muted-foreground">
        Пожалуйста, оставьте ваши контактные данные, чтобы мы могли связаться с вами для обсуждения проекта.
      </p>

      <div className="space-y-2">
        <Label htmlFor="clientName" className="text-foreground flex items-center gap-2">
          <User className="w-4 h-4 text-gold" />
          Ваше имя
        </Label>
        <Input
          id="clientName"
          placeholder="Например: Иванов Иван Иванович"
          value={data.clientName || ""}
          onChange={(e) => updateData({ clientName: e.target.value })}
          className="bg-input border-border focus:border-gold"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="clientEmail" className="text-foreground flex items-center gap-2">
          <Mail className="w-4 h-4 text-gold" />
          Email
        </Label>
        <Input
          id="clientEmail"
          type="email"
          placeholder="your@email.com"
          value={data.clientEmail || ""}
          onChange={(e) => updateData({ clientEmail: e.target.value })}
          className="bg-input border-border focus:border-gold"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="clientPhone" className="text-foreground flex items-center gap-2">
          <Phone className="w-4 h-4 text-gold" />
          Телефон
        </Label>
        <Input
          id="clientPhone"
          type="tel"
          placeholder="+7 (___) ___-__-__"
          value={data.clientPhone || ""}
          onChange={(e) => updateData({ clientPhone: e.target.value })}
          className="bg-input border-border focus:border-gold"
          required
        />
      </div>

      <div className="mt-8 p-6 bg-gold/10 border border-gold/30 rounded-lg">
        <p className="text-sm text-foreground">
          После отправки анкеты ваши ответы будут отправлены на почту{" "}
          <span className="text-gold font-semibold">data.guru.ai@gmail.com</span>.
          Мы свяжемся с вами в ближайшее время!
        </p>
      </div>
    </div>
  );
};

export default ContactBlock;
