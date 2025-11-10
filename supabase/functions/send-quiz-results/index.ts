import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface QuizData {
  businessDescription: string;
  mainGoal: string;
  mainServices: string;
  mostProfitable: string;
  uniqueness: string;
  idealClient: string;
  clientProblem: string;
  clientSource: string;
  competitor1Url: string;
  competitor1Likes: string;
  competitor1Dislikes: string;
  competitor2Url: string;
  competitor2Likes: string;
  competitor2Dislikes: string;
  exampleSites: string;
  targetAction: string;
  requiredPages: string;
  specialFeatures: string[];
  hasBranding: string;
  brandingFiles: string;
  siteVibe: string[];
  contentSource: string;
  hasDomain: string;
  domainName: string;
  budget: string;
  deadline: string;
  contactPerson: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}

const generateMarkdown = (data: QuizData): string => {
  return `# Анкета для разработки сайта LuxGyps

## Контактная информация
- **Имя:** ${data.clientName || 'Не указано'}
- **Email:** ${data.clientEmail || 'Не указано'}
- **Телефон:** ${data.clientPhone || 'Не указано'}

---

## Блок A: О Бизнесе (Стратегия)

### 1. Описание бизнеса
${data.businessDescription || 'Не заполнено'}

### 2. Главная цель сайта
${data.mainGoal || 'Не заполнено'}

### 3. Основные услуги
${data.mainServices || 'Не заполнено'}

### 4. Самая прибыльная услуга
${data.mostProfitable || 'Не заполнено'}

### 5. Уникальность
${data.uniqueness || 'Не заполнено'}

---

## Блок Б: О Клиентах (Аудитория)

### 1. Идеальный клиент
${data.idealClient || 'Не заполнено'}

### 2. Проблема клиента
${data.clientProblem || 'Не заполнено'}

### 3. Источник клиентов
${data.clientSource || 'Не заполнено'}

---

## Блок В: О Конкурентах (Референсы)

### Конкурент 1
- **URL:** ${data.competitor1Url || 'Не указано'}
- **Нравится:** ${data.competitor1Likes || 'Не заполнено'}
- **Не нравится:** ${data.competitor1Dislikes || 'Не заполнено'}

### Конкурент 2
- **URL:** ${data.competitor2Url || 'Не указано'}
- **Нравится:** ${data.competitor2Likes || 'Не заполнено'}
- **Не нравится:** ${data.competitor2Dislikes || 'Не заполнено'}

### Примеры сайтов
${data.exampleSites || 'Не заполнено'}

---

## Блок Г: О Будущем Сайте (Функционал)

### 1. Целевое действие
${data.targetAction || 'Не заполнено'}

### 2. Обязательные разделы
${data.requiredPages || 'Не заполнено'}

### 3. Специальные функции
${data.specialFeatures && data.specialFeatures.length > 0 ? data.specialFeatures.join(', ') : 'Не выбрано'}

---

## Блок Д: О Дизайне (Контент)

### 1. Фирменный стиль
${data.hasBranding || 'Не указано'}
${data.brandingFiles ? `Комментарий: ${data.brandingFiles}` : ''}

### 2. Настроение сайта
${data.siteVibe && data.siteVibe.length > 0 ? data.siteVibe.join(', ') : 'Не выбрано'}

### 3. Контент
${data.contentSource || 'Не указано'}

---

## Блок Е: Организационные вопросы

### 1. Домен
${data.hasDomain || 'Не указано'}
${data.domainName ? `Домен: ${data.domainName}` : ''}

### 2. Бюджет
${data.budget || 'Не указано'}

### 3. Срок запуска
${data.deadline || 'Не указано'}

### 4. Контактное лицо
${data.contactPerson || 'Не указано'}

---

*Анкета заполнена через LuxGyps Business Quiz*
*Дата: ${new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })}*
`;
};

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Received request to send quiz results");
    
    const quizData: QuizData = await req.json();
    console.log("Quiz data received:", { clientName: quizData.clientName, clientEmail: quizData.clientEmail });

    if (!quizData.clientName || !quizData.clientEmail) {
      console.error("Missing required fields: clientName or clientEmail");
      return new Response(
        JSON.stringify({ error: "Имя и email обязательны для заполнения" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Generate Markdown content
    const markdownContent = generateMarkdown(quizData);
    console.log("Markdown content generated, length:", markdownContent.length);

    // Send email via Resend
    console.log("Sending email to data.guru.ai@gmail.com");
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "LuxGyps Quiz <onboarding@resend.dev>",
        to: ["data.guru.ai@gmail.com"],
        subject: `Новая анкета: ${quizData.clientName}`,
        text: markdownContent,
        reply_to: quizData.clientEmail,
      }),
    });

    if (!emailResponse.ok) {
      const errorText = await emailResponse.text();
      console.error("Resend API error:", errorText);
      throw new Error(`Ошибка отправки email: ${errorText}`);
    }

    const emailResult = await emailResponse.json();
    console.log("Email sent successfully:", emailResult);

    // Send confirmation email to client
    console.log("Sending confirmation email to client:", quizData.clientEmail);
    const confirmationResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "LuxGyps Quiz <onboarding@resend.dev>",
        to: [quizData.clientEmail],
        subject: "Спасибо за заполнение анкеты LuxGyps",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h1 style="color: #D4AF37; text-align: center;">LuxGyps Business Quiz</h1>
            <p>Здравствуйте, ${quizData.clientName}!</p>
            <p>Спасибо за заполнение анкеты для разработки сайта. Мы получили ваши ответы и свяжемся с вами в ближайшее время для обсуждения вашего проекта.</p>
            <p style="margin-top: 30px;">С уважением,<br/>
            <strong>Квочкин В.А.</strong><br/>
            Web-дизайнер / Маркетолог</p>
            <p style="color: #D4AF37;">
              Email: data.guru.ai@gmail.com<br/>
              WhatsApp: +7 977-463-86-15
            </p>
          </div>
        `,
      }),
    });

    if (!confirmationResponse.ok) {
      console.error("Failed to send confirmation email, but main email was sent");
    } else {
      console.log("Confirmation email sent successfully");
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Анкета успешно отправлена",
        emailId: emailResult.id 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-quiz-results function:", error);
    return new Response(
      JSON.stringify({ 
        error: error.message || "Произошла ошибка при отправке анкеты" 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
