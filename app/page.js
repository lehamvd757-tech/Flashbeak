import './globals.css';
import Calculator from './Calculator';

export default function Home() {
  return (
    <>
      <nav id="nav">
        <a href="#" className="logo" aria-label="Электромонтаж — на главную">
          <svg className="logo-mark" viewBox="0 0 120 120" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
            <defs>
              <path id="fp1" d="M39 42 H52 V34 H68 V42 H81"/>
              <path id="fp2" d="M39 73 H51 V60 H60 V82 H81"/>
              <path id="fp3" d="M60 34 V88"/>
            </defs>
            <path className="lm-shield" d="M60 3 L108 21 V55 C108 86 86 109 60 117 C34 109 12 86 12 55 V21 Z"/>
            <path className="lm-inner"  d="M60 12 L98 27 V54 C98 80 80 100 60 109 C40 100 22 80 22 54 V27 Z"/>
            <path className="lm-trace"    d="M39 42 H52 V34 H68 V42 H81"/>
            <path className="lm-trace t2" d="M39 73 H51 V60 H60 V82 H81"/>
            <path className="lm-trace t3" d="M60 34 V88"/>
            <path className="lm-cap" d="M53 49 V61 M67 49 V61"/>
            <path className="lm-cap" d="M46 76 V87 M56 76 V87"/>
            <path className="lm-cap" d="M74 33 V44 M84 33 V44"/>
            <circle className="lm-node"    cx="39" cy="42" r="3.6"/>
            <circle className="lm-node n2" cx="81" cy="42" r="3.6"/>
            <circle className="lm-node n3" cx="39" cy="73" r="3.6"/>
            <circle className="lm-node n4" cx="81" cy="82" r="3.6"/>
            <circle className="lm-node n5" cx="60" cy="34" r="3.6"/>
            <circle className="lm-node n6" cx="60" cy="88" r="3.6"/>
            <circle className="lm-pulse" r="2.2">
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.86;1" dur="1.9s" repeatCount="indefinite" begin=".2s"/>
              <animateMotion dur="1.9s" repeatCount="indefinite" begin=".2s" rotate="auto"><mpath href="#fp1" xlinkHref="#fp1"/></animateMotion>
            </circle>
            <circle className="lm-pulse" r="2">
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.86;1" dur="2.2s" repeatCount="indefinite" begin=".65s"/>
              <animateMotion dur="2.2s" repeatCount="indefinite" begin=".65s" rotate="auto"><mpath href="#fp2" xlinkHref="#fp2"/></animateMotion>
            </circle>
            <circle className="lm-pulse" r="1.9">
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.86;1" dur="2.5s" repeatCount="indefinite" begin="1.05s"/>
              <animateMotion dur="2.5s" repeatCount="indefinite" begin="1.05s" rotate="auto"><mpath href="#fp3" xlinkHref="#fp3"/></animateMotion>
            </circle>
          </svg>
          <div className="logo-text">
            <div className="logo-title">Электро<em>монтаж</em></div>
            <div className="logo-sub">контроль энергии</div>
          </div>
        </a>
        <div className="nav-links" id="nav-links">
          <a href="#kak-rabotaem">Как работает</a>
          <a href="#elektroshield">Щиток</a>
          <a href="#o-mastere">О мастере</a>
          <a href="#sertifikaty">Сертификаты</a>
          <a href="#faq">FAQ</a>
          <a href="#kontakty">Контакты</a>
        </div>
        <div className="nav-burger" id="nav-burger"><span></span><span></span><span></span></div>
      </nav>

      <section className="hero">
        <div>
          <div className="hero-tag">Электромонтаж · расчёт с телефона</div>
          <h1>Смета электрики<br/>за <em>5–10 минут</em></h1>
          <p className="hero-sub">Возьмите рулетку, измерьте комнаты и отметьте точки. Калькулятор сам посчитает работы, материалы и примерную длину кабеля.</p>
          <p className="hero-note">Расчёт предварительный. Точная смета фиксируется после проверки объекта, щитка, стен и трасс.</p>
          <div className="stats">
            <div className="stat-item"><span className="stat-num">500+</span><span className="stat-lbl">объектов сдано</span></div>
            <div className="stat-item"><span className="stat-num">12 мес</span><span className="stat-lbl">гарантия</span></div>
            <div className="stat-item"><span className="stat-num">48 ч</span><span className="stat-lbl">фиксация цены</span></div>
          </div>
        </div>
        <Calculator />
      </section>

      <div className="divider"></div>

      <section className="section alt" id="elektroshield">
        <div className="shield-service">
          <div className="shield-main">
            <div className="shield-kicker">отдельная услуга</div>
            <div className="shield-title">Сборка электрощита без хаоса внутри</div>
            <p className="shield-desc">Щиток — это не просто коробка с автоматами. От него зависит, будут ли выдерживать линии кухня, кондиционер, бойлер, тёплый пол и розеточные группы.</p>
            <div className="shield-points">
              <div className="shield-point">🧰 Подбор автоматов, УЗО/дифавтоматов под реальные нагрузки</div>
              <div className="shield-point">⚡ Разделение линий: свет, розетки, кухня, техника, влажные зоны</div>
              <div className="shield-point">🧾 Аккуратная маркировка — понятно, что за что отвечает</div>
              <div className="shield-point">🛡️ Проверка логики защиты перед финальной фиксацией сметы</div>
            </div>
            <div className="shield-price"><span>Монтаж щитка и автоматики</span><strong>от 7 000 ₽</strong></div>
          </div>
          <div className="shield-visual" aria-label="Визуальный блок электрощита">
            <div className="shield-box">
              <div className="breaker-grid">
                <div className="breaker"></div><div className="breaker"></div><div className="breaker"></div><div className="breaker"></div>
                <div className="breaker"></div><div className="breaker"></div><div className="breaker"></div><div className="breaker"></div>
              </div>
              <div className="wire-lines"><span></span><span></span><span></span></div>
            </div>
            <div className="shield-caption">В калькуляторе щиток уже входит отдельной строкой. Этот блок объясняет клиенту, почему это важная часть сметы, а не «лишняя позиция».</div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="kak-rabotaem">
        <div className="sec-tag">как работает сервис</div>
        <h2 className="sec-h2">От замера рулеткой до сметы</h2>
        <div className="steps">
          <div className="step"><div className="step-icon">📱</div><div className="step-title">1. Вводите данные</div><div className="step-desc">Площадь комнаты, розетки, выключатели и свет. Не нужно знать электрику и метры кабеля.</div></div>
          <div className="step"><div className="step-icon">🧮</div><div className="step-title">2. Получаете расчёт</div><div className="step-desc">Система делит стоимость на работы и материалы, учитывает стены, монтаж и запас кабеля.</div></div>
          <div className="step"><div className="step-icon">📄</div><div className="step-title">3. Отправляете смету</div><div className="step-desc">Смету можно скачать, распечатать или отправить мастеру в мессенджер для точного расчёта.</div></div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section alt" id="o-mastere">
        <div className="sec-tag">о мастере</div>
        <h2 className="sec-h2">Работаю сам, отвечаю лично</h2>
        <div className="about-grid">
          <div>
            <p className="about-text">Калькулятор помогает быстро понять бюджет до выезда. После осмотра объекта можно уточнить трассы, щиток, группы, качество стен и финально зафиксировать смету.</p>
            <p className="about-text">Для крупных объектов можно использовать расчёт как первичный опросник: клиент сам собирает данные, а мастер получает уже структурированную заявку.</p>
            <div className="szn-badge">Самозанятый · официальный чек после оплаты</div>
          </div>
          <div className="trust-list">
            <div className="trust-item"><div className="ti-icon">✅</div><div><div className="ti-title">Понятная смета</div><div className="ti-sub">Отдельно работы, материалы и итог</div></div></div>
            <div className="trust-item"><div className="ti-icon">⚡</div><div><div className="ti-title">Быстрая оценка</div><div className="ti-sub">Без долгих звонков и ожидания</div></div></div>
            <div className="trust-item"><div className="ti-icon">🧾</div><div><div className="ti-title">Список материалов</div><div className="ti-sub">Можно использовать для закупки или проверки</div></div></div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      <section className="section" id="sertifikaty">
        <div className="sec-tag">квалификация</div>
        <h2 className="sec-h2">Сертификаты и допуски</h2>
        <div className="certs-grid">
          <div className="cert-card"><div className="cert-icon">⭐</div><div className="cert-title">Группа допуска по электробезопасности III</div><div className="cert-sub">Право работы в электроустановках до 1000 В</div><div className="cert-year">Подтверждается ежегодно</div></div>
          <div className="cert-card"><div className="cert-icon">📘</div><div className="cert-title">Удостоверение электромонтажника</div><div className="cert-sub">Профессиональная подготовка по специальности</div><div className="cert-year">Государственный образец</div></div>
          <div className="cert-card"><div className="cert-icon">➕</div><div className="cert-title">[Ваш сертификат]</div><div className="cert-sub">Добавьте название вашего документа или курса</div><div className="cert-year">—</div></div>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="sec-tag">частые вопросы</div>
        <h2 className="sec-h2">Отвечаю на то, что спрашивают чаще всего</h2>
        <div className="faq-list">
          {[
            {q:'Сколько времени занимает электромонтаж в квартире?', a:'Зависит от объёма. Студия или однушка с нуля — 3–5 рабочих дней. Двух-трёхкомнатная квартира — 7–12 дней. Точные сроки фиксируем перед стартом и вношу их в договорённость — чтобы вы могли планировать отделку.'},
            {q:'Работаете с материалами заказчика?', a:'Да, без проблем. Если вы уже купили розетки, кабель или щиток — буду работать с тем, что есть. Единственное — перед закупкой лучше уточнить у меня марку и сечение кабеля, чтобы не было несоответствий по проекту.'},
            {q:'Как проходит выезд на объект и нужно ли за него платить?', a:'Первичный выезд в пределах [города] и района — бесплатный. Смотрю объект, оцениваю стены, щиток, трассы. После этого подтверждаю или корректирую цену из калькулятора. Обычно расхождение минимальное — калькулятор считает честно.'},
            {q:'Что входит в гарантию и на какой срок?', a:'Гарантия 12 месяцев на все выполненные работы. Если в течение года выйдет из строя розетка, выключатель или соединение по моей вине — приеду и устраню бесплатно. Гарантия не распространяется на механические повреждения и вмешательство третьих лиц.'},
            {q:'Можно ли делать электрику параллельно с другими работами?', a:'Электрику лучше делать до чистовой отделки — штробы, монтаж кабеля и подрозетников идут первыми. С черновыми работами (стяжка, штукатурка) можно совмещать. Главное — согласовать последовательность, чтобы не повредить уже проложенные трассы.'},
            {q:'Работаете ли на сложных объектах — дома, склады, коммерция?', a:'Да. Для крупных и сложных объектов подключаю проверенную команду — работаем вместе не первый год. Трёхфазный ввод, силовые линии, автоматизация освещения — всё в рамках компетенции. Уточните объём в заявке и обсудим.'},
          ].map((item, i) => (
            <div className="faq-item" key={i}>
              <div className="faq-q" data-faq="true">
                <span className="faq-q-text">{item.q}</span>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-a"><div className="faq-a-inner">{item.a}</div></div>
            </div>
          ))}
        </div>
      </section>

      <footer id="kontakty">
        <div className="footer-logo">Электро<em>монтаж</em> · [Город]</div>
        <div className="footer-right">
          <div className="footer-phone">+7 (XXX) XXX-XX-XX</div>
          <div className="footer-hint">WhatsApp · Telegram · MAX · будни и выходные</div>
        </div>
      </footer>

      <div id="print-area"></div>
    </>
  );
}
