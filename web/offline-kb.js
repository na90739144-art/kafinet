
(function () {
  "use strict";

  const database = [
    {
      category: "بانکی",
      keywords: ["وام", "تسهیلات", "دریافت وام"],
      question: "چطور وام بگیرم؟",
      answer: "برای دریافت وام ابتدا شرایط بانک موردنظر، مدارک هویتی، وضعیت اعتبارسنجی و ضمانت‌های لازم را بررسی کنید. شرایط هر بانک متفاوت است."
    },
    {
      category: "بانکی",
      keywords: ["رمز پویا", "رمز یکبار مصرف"],
      question: "چطور رمز پویا فعال کنم؟",
      answer: "برای فعال‌سازی رمز پویا از برنامه رسمی بانک خود یا دستگاه خودپرداز و روش معرفی‌شده توسط بانک استفاده کنید."
    },
    {
      category: "دولتی",
      keywords: ["کارت ملی", "کارت ملی هوشمند"],
      question: "چطور کارت ملی بگیرم؟",
      answer: "برای ثبت درخواست کارت ملی هوشمند، شرایط و مراحل را از سامانه رسمی سازمان ثبت احوال بررسی کنید."
    },
    {
      category: "خودرو",
      keywords: ["بیمه شخص ثالث", "بیمه ماشین"],
      question: "چطور بیمه شخص ثالث بگیرم؟",
      answer: "برای خرید بیمه شخص ثالث، مشخصات خودرو و اطلاعات مالک را آماده کنید و از شرکت بیمه معتبر استعلام بگیرید."
    },
    {
      category: "کامپیوتر",
      keywords: ["رمز ویندوز", "فراموشی رمز"],
      question: "رمز ویندوز را فراموش کرده‌ام.",
      answer: "اگر حساب Microsoft دارید از روش بازیابی رسمی استفاده کنید. برای حساب محلی نیز از گزینه‌های بازیابی ویندوز کمک بگیرید."
    },
    {
      category: "اینترنت",
      keywords: ["اینترنت وصل نیست", "قطع اینترنت"],
      question: "چرا اینترنت وصل نمی‌شود؟",
      answer: "حالت پرواز را خاموش کنید، اتصال وای‌فای یا داده همراه را بررسی کنید و مودم را یک بار راه‌اندازی مجدد کنید."
    },
    {
      category: "آموزش",
      keywords: ["ثبت نام مدرسه", "ثبت نام دانش آموز"],
      question: "چطور ثبت‌نام مدرسه انجام بدهم؟",
      answer: "مدارک تحصیلی و هویتی را آماده کنید و مراحل ثبت‌نام را از مدرسه یا سامانه رسمی آموزش‌وپرورش پیگیری کنید."
    }
  ];

  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/[؟?!.,،؛:]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function search(question) {
    const input = normalize(question);

    if (!input) return null;

    let best = null;
    let bestScore = 0;

    for (const item of database) {
      const terms = [
        item.question,
        ...item.keywords
      ];

      for (const term of terms) {
        const normalizedTerm = normalize(term);

        let score = 0;

        if (input === normalizedTerm) {
          score = 100;
        } else if (input.includes(normalizedTerm)) {
          score = 80;
        } else if (normalizedTerm.includes(input)) {
          score = 60;
        } else {
          const words = normalizedTerm.split(" ");

          for (const word of words) {
            if (word.length > 2 && input.includes(word)) {
              score += 15;
            }
          }
        }

        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      }
    }

    if (bestScore < 30 || !best) {
      return null;
    }

    return {
      answer: best.answer,
      category: best.category,
      question: best.question,
      offline: true
    };
  }

  window.OfflineKnowledge = {
    search,
    count: database.length
  };

})();
