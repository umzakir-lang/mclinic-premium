"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

function fmt(price: number | string): string {
  if (typeof price === "string") return price + " ₸";
  return price.toLocaleString("ru-RU") + " ₸";
}

type Item = { name: string; price?: number | string; priceAdult?: number; priceChild?: number };
type Category = { title: string; items: Item[]; dualPrice?: boolean };
type Group = { id: string; icon: React.ReactNode; title: string; categories: Category[] };

// Буфер с крестом — приёмы и консультации
const ICON_DOCTOR = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="8" y="2" width="8" height="4" rx="1"/>
    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/>
    <path d="M12 11v4M10 13h4"/>
  </svg>
);
// Концентрические дуги — УЗИ диагностика
const ICON_UZI = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.93 4.93a10 10 0 000 14.14"/>
    <path d="M7.76 7.76a6 6 0 000 8.49"/>
    <path d="M10.6 10.6a2 2 0 000 2.83"/>
    <path d="M19.07 4.93a10 10 0 010 14.14"/>
    <path d="M16.24 7.76a6 6 0 010 8.49"/>
    <path d="M13.4 10.6a2 2 0 010 2.83"/>
  </svg>
);
// Пластырь — процедуры и лечение
const ICON_PROCEDURE = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="7" y="2" width="10" height="20" rx="5"/>
    <path d="M12 7v4M12 13h.01"/>
    <path d="M7 12h10"/>
  </svg>
);
// Капля с плюсом — IV терапия
const ICON_IV = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6 9 4 13 4 16a8 8 0 0016 0c0-3-2-7-8-14z"/>
    <path d="M12 12v4M10 14h4"/>
  </svg>
);
// Атом — генетические исследования
const ICON_DNA = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
  </svg>
);
// Лупа с плюсом — диагностика и прочее
const ICON_MORE = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="M21 21l-4.35-4.35"/>
    <path d="M11 8v6M8 11h6"/>
  </svg>
);

const GROUPS: Group[] = [
  {
    id: "consultations",
    icon: ICON_DOCTOR,
    title: "Приёмы и консультации",
    categories: [
      {
        title: "Педиатрия", items: [
          { name: "Текущий приём педиатра", price: 17000 },
          { name: "Повторный приём педиатра", price: 15000 },
          { name: "Профилактический осмотр педиатра", price: 20000 },
          { name: "Текущий приём Ілияс Г.А.", price: 30000 },
          { name: "Профилактический осмотр педиатра Ілияс Г.А.", price: 35000 },
          { name: "Выезд педиатра на дом", price: 34000 },
        ]
      },
      {
        title: "Терапия", items: [
          { name: "Текущий приём терапевта", price: 17000 },
          { name: "Повторный приём терапевта", price: 15000 },
          { name: "Текущий приём Ілияс Г.А.", price: 50000 },
          { name: "Выезд терапевта на дом", price: 34000 },
        ]
      },
      {
        title: "Оториноларингология (ЛОР)", items: [
          { name: "Текущий приём оториноларинголога", price: 17000 },
          { name: "Повторный приём оториноларинголога", price: 15000 },
          { name: "Текущий приём Умаровой М.М.", price: 30000 },
          { name: "Повторный приём Умаровой М.М.", price: 20000 },
          { name: "Текущий приём Махаметовой Л.М.", price: 20000 },
          { name: "Повторный приём Махаметовой Л.М.", price: 15000 },
          { name: "Текущий приём сурдолога", price: 10000 },
        ]
      },
      {
        title: "Неврология", items: [
          { name: "Текущий приём невролога", price: 20000 },
        ]
      },
      {
        title: "Кардиология", items: [
          { name: "Текущий приём кардиолога", price: 17000 },
          { name: "Повторный приём кардиолога", price: 15000 },
          { name: "Консультация + ЭКГ", price: 20000 },
          { name: "Кардиологический комплекс (консультация+УЗИ сердца+ЭКГ) — детский", price: 30000 },
          { name: "Кардиологический комплекс (консультация+УЗИ сердца+ЭКГ) — взрослый", price: 35000 },
        ]
      },
      {
        title: "Эндокринология", items: [
          { name: "Текущий приём эндокринолога", price: 17000 },
        ]
      },
      {
        title: "Урология", items: [
          { name: "Текущий приём уролога", price: 17000 },
          { name: "Повторный приём уролога", price: 15000 },
        ]
      },
      {
        title: "Интегративная медицина", items: [
          { name: "Консультация интегративного врача Умаровой М.М.", price: 200000 },
          { name: "Консультация интегративного врача Ілияс Г.А.", price: 200000 },
          { name: "Первичный приём интегративного врача Бегалиевой Г.М.", price: 81000 },
          { name: "Повторный приём интегративного врача Бегалиевой Г.М.", price: 68850 },
          { name: "Консультация интегративного врача", price: 50000 },
        ]
      },
      {
        title: "Нутрициология", items: [
          { name: "Консультация нутрициолога", price: 30000 },
          { name: "Сопровождение нутрициолога", price: 120000 },
          { name: "Индивидуальные рекомендации по питанию", price: 40000 },
        ]
      },
      {
        title: "Онлайн консультации", items: [
          { name: "Онлайн консультация оториноларинголога", price: 15000 },
          { name: "Онлайн консультация педиатра", price: 15000 },
          { name: "Онлайн консультация терапевта", price: 15000 },
        ]
      },
    ]
  },
  {
    id: "uzi",
    icon: ICON_UZI,
    title: "УЗИ диагностика",
    categories: [
      {
        title: "Стандартное УЗИ", dualPrice: true, items: [
          { name: "Органы брюшной полости (ОБП)", priceAdult: 15300, priceChild: 12420 },
          { name: "ОБП + почки", priceAdult: 16200, priceChild: 13500 },
          { name: "УЗИ на полный желудок", priceAdult: 2000 },
          { name: "Почки", priceAdult: 10350, priceChild: 9000 },
          { name: "Щитовидная железа", priceAdult: 12420, priceChild: 10350 },
          { name: "Молочные железы", priceAdult: 14400, priceChild: 10350 },
          { name: "Желчный пузырь с определением сократительной функции", priceAdult: 11700 },
          { name: "Мочевой пузырь", priceAdult: 9000, priceChild: 8280 },
          { name: "Предстательная железа с определением остаточной мочи", priceAdult: 16500, priceChild: 10350 },
          { name: "Комплекс урологический (предстательная железа, мочевой пузырь, почки)", priceAdult: 31050, priceChild: 20700 },
          { name: "Органы мошонки", priceAdult: 16560, priceChild: 13455 },
          { name: "Трузи простаты", priceAdult: 9000 },
          { name: "Лимфатические узлы (одна область)", priceAdult: 10350, priceChild: 9000 },
          { name: "Подчелюстная (подъязычная), околоушная железа", priceAdult: 10350, priceChild: 9315 },
          { name: "Мягкие ткани", priceAdult: 10350, priceChild: 9315 },
          { name: "Пазухи носа", priceAdult: 10350, priceChild: 9315 },
          { name: "Плевральные области", priceAdult: 9315, priceChild: 8280 },
          { name: "УЗИ лонного сочленения", priceAdult: 9000, priceChild: 6000 },
          { name: "Органы малого таза (ОМТ) трансвагинально", priceAdult: 13455 },
          { name: "Органы малого таза (ОМТ) абдоминально", priceAdult: 13455, priceChild: 10315 },
          { name: "Гемангиомы (Допплер)", priceChild: 9000 },
          { name: "НСГ (нейросонография) через родничок", priceChild: 12420 },
          { name: "ТУС (транскраниальная сонография) после года", priceChild: 14490 },
          { name: "УЗДГ сосудов головного мозга (шея + голова)", priceAdult: 25875, priceChild: 20700 },
          { name: "УЗДГ шейного отдела (ЭКДС)", priceAdult: 14490, priceChild: 12420 },
          { name: "УЗДГ комплекс (сосуды головного мозга шеи+глаз)", priceAdult: 27945, priceChild: 23805 },
          { name: "УЗДГ сосудов глаз (орбиты)", priceAdult: 10350, priceChild: 9315 },
          { name: "УЗДГ вен нижних конечностей", priceAdult: 17595, priceChild: 13455 },
          { name: "УЗДГ вен верхних конечностей", priceAdult: 17595, priceChild: 13455 },
          { name: "УЗДГ артерий нижних конечностей", priceAdult: 17595, priceChild: 13455 },
          { name: "УЗДГ артерий верхних конечностей", priceAdult: 17595, priceChild: 13455 },
          { name: "УЗДГ сосудов почек", priceAdult: 17595, priceChild: 13455 },
          { name: "УЗДГ вен малого таза", priceAdult: 10800 },
          { name: "УЗДГ аорты и её ветвей", priceAdult: 17595, priceChild: 10350 },
          { name: "Мышц (ГКСМ) на кривошею", priceChild: 9315 },
          { name: "Спинальная УСГ (УЗИ позвоночника)", priceChild: 13455 },
          { name: "Тазобедренный сустав (ТБС) до 6 месяцев", priceChild: 9000 },
          { name: "УЗИ сустава 1 ед. (коленный, голеностопный, плечевой, лучезапястный)", priceAdult: 15525, priceChild: 10350 },
          { name: "Вилочковая железа", priceAdult: 15525, priceChild: 10350 },
          { name: "Цервикометрия (УЗИ шейки матки)", priceAdult: 7200 },
          { name: "Фолликулометрия (первичная, 5–6 д.)", priceAdult: 10350 },
          { name: "Фолликулометрия (вторичная, 21 день)", priceAdult: 10350 },
          { name: "Фолликулометрия (вторичная, 13–14 день)", priceAdult: 10350 },
          { name: "Определение ИАЖ — индекс амниотической жидкости", priceAdult: 7200 },
          { name: "УЗИ плода вне скрининга (с 11 нед. до 42 нед.)", priceAdult: 13455 },
          { name: "УЗИ на ранних сроках беременности ОМТ (до 12 нед.)", priceAdult: 13455 },
          { name: "Контроль СБ — сердцебиение плода", priceAdult: 9000 },
          { name: "Допплерометрия плода с 20 нед. беременности", priceAdult: 11700 },
          { name: "Биофизический профиль плода после 30 недели", priceAdult: 9000 },
        ]
      },
      {
        title: "Экспертное УЗИ (аппарат Voluson Signature 20)", items: [
          { name: "УЗИ малый срок", price: 15000 },
          { name: "1-й скрининг при беременности (с 3-4D)", price: 32000 },
          { name: "2-й скрининг при беременности (с 3-4D)", price: 32000 },
          { name: "3-й скрининг при беременности (с 3-4D)", price: 32000 },
          { name: "Внескрининговое исследование беременной", price: 23000 },
          { name: "Допплерометрия (УЗДГ сосудов плода, пуповины)", price: 22000 },
          { name: "Биофизический профиль плода", price: 23000 },
          { name: "УЗИ малый срок (многоплодная беременность)", price: 18000 },
          { name: "1-й скрининг (многоплодная, с 3-4D)", price: 40000 },
          { name: "2-й скрининг (многоплодная, с 3-4D)", price: 40000 },
          { name: "3-й скрининг (многоплодная, с 3-4D)", price: 40000 },
          { name: "Внескрининговое исследование (многоплодная)", price: 35000 },
          { name: "Допплерометрия (многоплодная)", price: 27000 },
          { name: "БПП (многоплодная)", price: 28000 },
          { name: "УЗИ органов малого таза (с 3-4D)", price: 25000 },
          { name: "Цервикометрия (УЗИ шейки матки)", price: 17000 },
          { name: "УЗИ мягких тканей (рубец после КС)", price: 15000 },
          { name: "УЗИ лонного сочленения (расхождение костей)", price: 15000 },
          { name: "Фолликулометрия", price: 15000 },
          { name: "УЗИ молочных желез", price: 20000 },
          { name: "УЗИ брюшной полости", price: 15000 },
          { name: "УЗИ брюшной полости и почек", price: 25000 },
          { name: "УЗИ щитовидной железы", price: 20000 },
          { name: "УЗИ тазового дна", price: 20000 },
          { name: "УЗИ почек", price: 15000 },
          { name: "УЗИ мочевого пузыря", price: 10000 },
        ]
      },
      {
        title: "Экспертное УЗИ — общая диагностика", items: [
          { name: "УЗИ щитовидной железы", price: 18000 },
          { name: "УЗИ предстательной железы", price: 18000 },
          { name: "УЗИ органов мошонки", price: 18000 },
          { name: "УЗИ органов забрюшинного пространства (почки, надпочечники)", price: 15000 },
          { name: "УЗИ органов брюшной полости (печень, ПЖ, селезёнка, ЖП)", price: 15000 },
          { name: "УЗИ мягких тканей", price: 15000 },
          { name: "УЗИ мочевого пузыря", price: 10000 },
          { name: "УЗИ молочных желез", price: 18000 },
          { name: "УЗИ коленного сустава (1 ед.)", price: 14000 },
          { name: "УЗДГ сосудов почек", price: 13000 },
          { name: "УЗДГ сосудов брахиоцефального ствола", price: 13000 },
          { name: "УЗДГ артерий нижних конечностей", price: 13000 },
          { name: "УЗДГ артерий верхних конечностей", price: 13000 },
          { name: "ТАБ — щитовидная железа", price: 35000 },
          { name: "ТАБ — периферические лимфатические узлы", price: 35000 },
          { name: "ТАБ — мягкие ткани", price: 35000 },
          { name: "ТАБ — молочные железы", price: 35000 },
        ]
      },
    ]
  },
  {
    id: "procedures",
    icon: ICON_PROCEDURE,
    title: "Процедуры и лечение",
    categories: [
      {
        title: "ЛОР — диагностика", items: [
          { name: "Игровая аудиометрия", price: 7000 },
          { name: "Тимпанометрия", price: 5000 },
          { name: "Тональная пороговая аудиометрия", price: 7000 },
          { name: "Эндоскопический осмотр без консультации", price: 7000 },
          { name: "Стрептатест", price: 5500 },
        ]
      },
      {
        title: "ЛОР — лечение и процедуры", items: [
          { name: "УЗОЛ горла (ультразвуковое орошение слизистой горла)", price: 5000 },
          { name: "Комплекс на миндалины", price: 11000 },
          { name: "Вакуумная санация миндалин (аппарат Тонзиллор)", price: 6000 },
          { name: "Промывание небных миндалин ручным методом", price: 6000 },
          { name: "Фонофорез", price: 3500 },
          { name: "Лазерная терапия", price: 3000 },
          { name: "Светотерапия (инфракрасной лампой)", price: 3000 },
          { name: "Вливание в гортань лекарственных средств", price: 6000 },
          { name: "УФО ЛОР-органов", price: 3000 },
          { name: "Ингаляционная терапия на аппарате Pari-sinus", price: 5000 },
          { name: "УЗОЛ носа (ультразвуковое орошение слизистой носа)", price: 5000 },
          { name: "Промывание носа методом перемещения («Кукушка»)", price: 5000 },
          { name: "Аспирация слизи", price: 2000 },
          { name: "Турунда 1 ноздря", price: 3000 },
          { name: "Турунда 2 ноздри", price: 6000 },
          { name: "Парацентез", price: 10000 },
          { name: "Промывание пазух через естественное соустье — 1 пазуха", price: 6000 },
          { name: "Пункция гайморовой пазухи", price: 12000 },
          { name: "Туалет уха — промывание водой 1 ухо", price: 3000 },
          { name: "Туалет уха — сухой 1 ухо", price: 3000 },
          { name: "Турунда 1 ухо", price: 3000 },
          { name: "Турунда 2 уха", price: 6000 },
          { name: "Электрофорез 1 ухо", price: 4500 },
          { name: "Электрофорез 2 уха", price: 9000 },
          { name: "Введение лекарственного препарата в уши", price: 6000 },
          { name: "Вскрытие паратонзиллярного абсцесса", price: 12000 },
          { name: "Вскрытие фурункула", price: 10000 },
          { name: "Катетеризация слуховых труб с введением лекарственных средств", price: 5000 },
          { name: "Перевязка после вскрытия абсцессов, фурункулов", price: 6000 },
          { name: "Пневмо-массаж барабанных перепонок (ручной метод)", price: 2000 },
          { name: "Продувание слуховых труб по Полицеру", price: 5000 },
          { name: "Тимпанопункция", price: 5000 },
          { name: "Установка силиконовой плёнки", price: 65000 },
          { name: "Удаление инородного тела", price: 6000 },
          { name: "Удаление сплинта", price: 6000 },
          { name: "Удаление швов", price: 3000 },
        ]
      },
      {
        title: "Кардиология — диагностика", items: [
          { name: "ЭКГ", price: 5000 },
          { name: "УЗИ сердца (Эхо КГ)", price: 15000 },
        ]
      },
      {
        title: "Урология — процедуры", items: [
          { name: "Циркумцизия (обрезание крайней плоти) — дети", price: 50000 },
          { name: "Циркумцизия (обрезание крайней плоти) — взрослые", price: 70000 },
          { name: "Снятие швов (1 шов)", price: 2000 },
          { name: "Прижигание/удаление папиллом в интимной зоне (1 шт.)", price: 5000 },
          { name: "Прижигание/удаление папиллом (1 шт.)", price: 2500 },
          { name: "Прижигание полипов", price: 20000 },
          { name: "Введение имплантов (1 имплант)", price: 25000 },
          { name: "Массаж простаты", price: 5000 },
          { name: "Назначение лечения ЗППП, ИППП", price: 30000 },
          { name: "Перевязка послеоперационной раны", price: 7000 },
        ]
      },
    ]
  },
  {
    id: "iv",
    icon: ICON_IV,
    title: "IV Терапия",
    categories: [
      {
        title: "Услуги процедурного кабинета", items: [
          { name: "Консультация по подбору IV-терапии", price: 10000 },
          { name: "Клинический минимум по IV-терапии", price: 46480 },
          { name: "Внутривенное капельное вливание. Пакет макси", price: 10000 },
          { name: "Внутривенное капельное вливание. Пакет мини", price: 4690 },
          { name: "Установка катетера", price: 4000 },
          { name: "Подкожная инъекция", price: 2000 },
          { name: "Внутривенное вливание", price: 1500 },
          { name: "Внутримышечный укол", price: 1000 },
          { name: "Перевязка раны с антисептической обработкой", price: "5 000 – 15 000" },
        ]
      },
      {
        title: "Программы IV терапии", items: [
          { name: "Программа Beauty", price: 37000 },
          { name: "Программа Cardio", price: 39000 },
          { name: "Программа Detox", price: 37000 },
          { name: "Программа Immuno", price: 30000 },
          { name: "Программа IQ Active", price: 42000 },
          { name: "Программа Power", price: 43000 },
          { name: "Программа Toxicosis", price: 37000 },
          { name: "Программа Мозг", price: 53990 },
        ]
      },
    ]
  },
  {
    id: "genetics",
    icon: ICON_DNA,
    title: "Генетические исследования",
    categories: [
      {
        title: "Генетические тесты", items: [
          { name: "My Expert (55 генов)", price: 250000 },
          { name: "My Vitamins (33 гена)", price: 175000 },
          { name: "My Wellness (32 гена)", price: 175000 },
          { name: "My Baby (12 генов)", price: 135000 },
          { name: "My Beauty (34 гена)", price: 175000 },
          { name: "My Detox (33 гена)", price: 175000 },
          { name: "My Balance", price: 155000 },
          { name: "My Feminity (18 генов)", price: 155000 },
          { name: "My Feminity Age+ (16 генов)", price: 155000 },
          { name: "My Immunity (14 генов)", price: 105000 },
          { name: "My Neuro (10 генов)", price: 105000 },
          { name: "My Smiles (26 генов)", price: 165000 },
          { name: "My Sugar (25 генов)", price: 165000 },
        ]
      },
    ]
  },
  {
    id: "diagnostics",
    icon: ICON_MORE,
    title: "Диагностика и прочее",
    categories: [
      {
        title: "Аппаратная диагностика", items: [
          { name: "Биоимпедансометрия", price: 10000 },
        ]
      },
      {
        title: "Лабораторные исследования", items: [
          { name: "ХМС по Осипову", price: 60000 },
        ]
      },
      {
        title: "Выезд на дом", items: [
          { name: "Выезд педиатра на дом", price: 34000 },
          { name: "Выезд терапевта на дом", price: 34000 },
          { name: "Выезд мед. сестры на дом", price: 30000 },
        ]
      },
    ]
  },
];

export function Prices() {
  const t = useTranslations("prices");
  const ref = useRef<HTMLDivElement>(null);
  const [openGroup, setOpenGroup] = useState<string | null>("consultations");
  const [openCat, setOpenCat] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.06 }
    );
    ref.current?.querySelectorAll(".reveal")?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="prices" ref={ref} className="py-24 relative"
      style={{ background: "linear-gradient(180deg, #f4faff 0%, #EAF4FF 100%)" }}>
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #b0daff, transparent)" }} />

      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="eyebrow-dark reveal justify-center mb-4">{t("eyebrow")}</div>
          <h2 className="reveal reveal-delay-1 font-black text-[#0F172A] leading-tight mb-3"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}>
            {t("title")}
          </h2>
          <p className="reveal reveal-delay-2 text-[#64748B] text-sm">{t("subtitle")}</p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {GROUPS.map((group, gi) => {
            const isGroupOpen = openGroup === group.id;
            return (
              <div key={group.id}
                className={`reveal rounded-2xl border overflow-hidden transition-all duration-200`}
                style={{
                  borderColor: isGroupOpen ? "#76b9ff" : "#d0e8ff",
                  boxShadow: isGroupOpen ? "0 4px 24px rgba(118,185,255,0.15)" : "none",
                  background: "white",
                }}>
                {/* Group header */}
                <button
                  onClick={() => { setOpenGroup(isGroupOpen ? null : group.id); setOpenCat(null); }}
                  className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors"
                  style={{ background: isGroupOpen ? "#EAF4FF" : "white" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
                      style={{ background: isGroupOpen ? "#0f2c54" : "#EAF4FF", color: isGroupOpen ? "white" : "#0f2c54" }}>
                      {group.icon}
                    </div>
                    <span className="font-bold text-[#0F172A] text-base">{group.title}</span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{ background: "#EAF4FF", color: "#0f2c54" }}>
                      {group.categories.reduce((s, c) => s + c.items.length, 0)} услуг
                    </span>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0f2c54" strokeWidth="2"
                    className="shrink-0 transition-transform duration-300"
                    style={{ transform: isGroupOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {/* Group content */}
                {isGroupOpen && (
                  <div className="border-t border-[#EAF4FF]">
                    {group.categories.map((cat, ci) => {
                      const catKey = `${group.id}-${ci}`;
                      const isCatOpen = openCat === catKey;
                      return (
                        <div key={ci} className="border-b border-[#F1F9FF] last:border-0">
                          {/* Category header */}
                          <button
                            onClick={() => setOpenCat(isCatOpen ? null : catKey)}
                            className="w-full flex items-center justify-between px-6 py-3 text-left hover:bg-[#F8FCFF] transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ background: isCatOpen ? "#0f2c54" : "#b0daff" }} />
                              <span className="text-sm font-semibold text-[#334155]">{cat.title}</span>
                              <span className="text-xs text-[#94A3B8]">({cat.items.length})</span>
                            </div>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2"
                              className="shrink-0 transition-transform duration-200"
                              style={{ transform: isCatOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                              <path d="M6 9l6 6 6-6" />
                            </svg>
                          </button>

                          {/* Items */}
                          {isCatOpen && (
                            <div className="px-6 pb-4">
                              {cat.dualPrice && (
                                <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 mb-2 pb-2 border-b border-[#F1F5F9]">
                                  <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wide">Услуга</span>
                                  <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wide text-right min-w-[80px]">Взрослые</span>
                                  <span className="text-xs font-semibold text-[#94A3B8] uppercase tracking-wide text-right min-w-[70px]">Дети</span>
                                </div>
                              )}
                              <div className="space-y-0.5">
                                {cat.items.map((item, ii) => (
                                  <div key={ii}
                                    className="group flex items-center justify-between py-2 px-3 rounded-lg hover:bg-[#F8FCFF] transition-colors"
                                    style={cat.dualPrice
                                      ? { display: "grid", gridTemplateColumns: "1fr auto auto", gap: "1rem" }
                                      : {}
                                    }>
                                    <span className="text-sm text-[#475569] leading-snug">{item.name}</span>
                                    {cat.dualPrice ? (
                                      <>
                                        <span className="text-sm font-bold text-right min-w-[80px]"
                                          style={{ color: item.priceAdult ? "#0f2c54" : "#CBD5E1" }}>
                                          {item.priceAdult ? fmt(item.priceAdult) : "—"}
                                        </span>
                                        <span className="text-sm font-bold text-right min-w-[70px]"
                                          style={{ color: item.priceChild ? "#0f2c54" : "#CBD5E1" }}>
                                          {item.priceChild ? fmt(item.priceChild) : "—"}
                                        </span>
                                      </>
                                    ) : (
                                      <span className="text-sm font-bold shrink-0 ml-4"
                                        style={{ color: "#0f2c54" }}>
                                        {item.price !== undefined ? fmt(item.price) : "—"}
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Note + CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl"
          style={{ background: "white", border: "1.5px solid #b0daff" }}>
          <p className="text-[#64748B] text-sm">
            <span className="font-semibold text-[#0f2c54]">* </span>
            {t("note")}
          </p>
          <button onClick={() => window.dispatchEvent(new CustomEvent("openBookingModal"))}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #0f2c54, #1a3d6e)" }}>
            {t("cta")}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
