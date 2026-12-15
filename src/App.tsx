import { useState } from 'react'
import { siteConfig } from './config'

const outcomes = [
  ['01', 'Карта года', 'Все цели, помесячные ориентиры, рубежи и условия возврата к тому, что пока стоит на паузе.'],
  ['02', 'Личный прогноз', 'Периоды 2027 года, связанные не с абстрактными обещаниями, а с вашими решениями.'],
  ['03', 'Одна цель в глубину', 'Полный путь от выбора до первого действия — как образец метода для остальных целей.'],
  ['04', 'Шаг на 72 часа', 'Посильное действие, его уменьшенная версия и понятный признак результата.'],
  ['05', 'Метод пересборки', 'Способ обновить карту, если изменились сроки, деньги, нагрузка или сама цель.'],
]

const days = [
  ['I', 'Вернуть себе год', 'Восстановить 2026-й по фактам и забрать из него рабочие опоры.'],
  ['II', 'Освободить место', 'Решить, что завершить, делегировать, перенести или отпустить.'],
  ['III', 'Назвать цели', 'Собрать от одной до десяти целей, сроки и признаки результата.'],
  ['IV', 'Сравнить пути', 'Увидеть варианты, цену каждого решения и первый обратимый шаг.'],
  ['V', 'Добавить прогноз', 'Применить личные периоды там, где они уточняют темп или момент сверки.'],
  ['VI', 'Собрать карту', 'Распределить цели по году и подробно разложить одну ближайшую.'],
  ['VII', 'Подтвердить маршрут', 'Выбрать действие на 72 часа и даты, которые нужны в календаре.'],
]

const faq = [
  ['Нужно заранее знать свои цели?', 'Нет. Один из этапов программы посвящён тому, чтобы сформулировать цели своими словами и проверить их на реальность.'],
  ['Вы распишете все мои цели?', 'Все цели попадут на годовую карту. Одну ближайшую вы разложите подробно и освоите метод, по которому сможете работать с остальными самостоятельно.'],
  ['Что делает ИИ-агент?', 'Связывает цели, сроки, ресурсы и личный прогноз, показывает ограничения и варианты очередности, помогает собрать черновик карты. Финальные решения принимает участница.'],
  ['Что нужно для работы с ИИ-агентом?', 'ИИ-агент программы входит в оба тарифа. Для его использования нужна действующая платная подписка ChatGPT; она приобретается отдельно и не входит в стоимость участия.'],
  ['Прогноз решает, когда мне действовать?', 'Нет. Сначала учитываются факты, сроки и ресурсы. Прогноз подключается там, где помогает уточнить темп, объём или момент проверки решения.'],
  ['Чем отличаются тарифы?', 'В самостоятельном тарифе — закрытый канал и три эфира в записи. В тарифе с поддержкой дополнительно открывается чат с Татьяной.'],
  ['Что, если я не успею за семь дней?', 'Метод предусматривает возвращение после паузы: вы не начинаете всё заново, а обновляете следующий шаг по текущим фактам.'],
]

function formatPrice(value: number | null) {
  return value ? `${new Intl.NumberFormat('ru-RU').format(value)} ₽` : 'Цена будет объявлена'
}

type TariffKey = 'self' | 'support'

function Tariff({ type }: { type: TariffKey }) {
  const [offer, setOffer] = useState(false)
  const [privacy, setPrivacy] = useState(false)
  const tariff = siteConfig.tariffs[type]
  const supported = type === 'support'
  const ready = Boolean(siteConfig.salesOpen && tariff.paymentUrl && offer && privacy)
  const lines = supported
    ? ['Закрытый канал', 'Три эфира в записи', 'ИИ-агент программы', 'Личный прогноз и планировщик', 'Шаблон карты года', 'Чат с Татьяной']
    : ['Закрытый канал', 'Три эфира в записи', 'ИИ-агент программы', 'Личный прогноз и планировщик', 'Шаблон карты года', 'Без личного чата']

  return (
    <article className={`tariff ${supported ? 'tariffLight' : ''}`}>
      <div className="tariffMeta">
        <span>{supported ? '02' : '01'}</span>
        <small>{supported ? 'С поддержкой' : 'Самостоятельный'}</small>
      </div>
      <h3>{supported ? 'С Таней рядом' : 'В своём ритме'}</h3>
      <p className="tariffIntro">{supported ? 'Тот же маршрут плюс закрытый чат, где можно задать вопрос и получить поддержку.' : 'Весь метод и инструменты для самостоятельной работы без личной проверки.'}</p>
      <div className="tariffPrice">
        <span>Стоимость участия</span>
        <strong>{formatPrice(tariff.marathonPrice)}</strong>

      </div>
      <ul>{lines.map((line) => <li key={line}>{line}</li>)}</ul>
      {siteConfig.salesOpen && <div className="consents">
        <label><input type="checkbox" checked={offer} onChange={(event) => setOffer(event.target.checked)} /><span>Принимаю <a href={siteConfig.offerUrl} target="_blank" rel="noreferrer">публичную оферту</a></span></label>
        <label><input type="checkbox" checked={privacy} onChange={(event) => setPrivacy(event.target.checked)} /><span>Соглашаюсь с <a href={siteConfig.consentUrl} target="_blank" rel="noreferrer">обработкой данных</a> и ознакомилась с <a href={siteConfig.privacyUrl} target="_blank" rel="noreferrer">политикой</a></span></label>
      </div>}
      <a className={`buyButton ${ready ? '' : 'isDisabled'}`} href={ready ? tariff.paymentUrl : undefined} aria-disabled={!ready} onClick={(event) => { if (!ready) event.preventDefault() }} target="_blank" rel="noreferrer">
        <span>{siteConfig.salesOpen ? 'Выбрать участие' : 'Продажи закрыты'}</span><b>{siteConfig.salesOpen ? '↗' : '—'}</b>
      </a>
      {siteConfig.salesOpen && <a className="reserveLink" href={siteConfig.supportUrl} target="_blank" rel="noreferrer">Если оплата не открывается — написать Тане</a>}
    </article>
  )
}

function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="site" id="top">
      <section className="hero">
        <header className="topbar">
          <a className="wordmark" href="#top"><span>TA</span><b>ГОД НА МИЛЛИОН</b></a>
          <nav><a href="#result">Результат</a><a href="#route">Маршрут</a><a href="#tariffs">Участие</a></nav>
          <a className="headerCta" href="#tariffs">Выбрать формат</a>
        </header>

        <div className="heroCopy">
          <p className="kicker">15–21 декабря · 7 дней перехода</p>
          <p className="productLabel">Год на миллион</p>
          <h1>2027</h1>
          <h2>Год, который<br />собирают осознанно</h2>
          <p className="heroText">Закрыть 2026-й. Соединить цели с реальной жизнью и личным прогнозом. Получить карту года — и метод, по которому её можно обновлять.</p>
          <a className="editorialCta" href="#tariffs"><span>Выбрать участие</span><b>↗</b></a>
        </div>

        <figure className="heroPhoto">
          <img src="./tatiana-abdulaeva.png" alt="Татьяна Абдулаева" />
          <figcaption>Татьяна Абдулаева<br /><span>автор и ведущая</span></figcaption>
        </figure>

        <div className="heroIndex"><span>Старт 15 декабря</span><span>Финал 21 декабря</span><span>3 эфира в записи</span><span>4 практики</span></div>
      </section>

      <main>
        <section className="editorialStatement">
          <p>15–21 декабря · неделя перехода</p>
          <h2>Начать до Нового года.<br /><em>Завершить в день зимнего солнцестояния</em></h2>
          <span>21 декабря становится смысловой точкой перехода: старый цикл завершён, а карта нового уже собрана и подтверждена действием.</span>
        </section>

        <section className="resultSection" id="result">
          <div className="sectionLabel"><span>01</span><p>Результат</p></div>
          <div className="resultLead">
            <p>После программы</p>
            <h2>Не просто план.<br />Личная логика года.</h2>
            <div className="resultNote">На карте видны все цели. Одну ближайшую вы проходите подробно — и осваиваете метод для самостоятельной работы с остальными.</div>
          </div>
          <div className="outcomeList">
            {outcomes.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="routeSection" id="route">
          <div className="routeIntro">
            <div className="sectionLabel light"><span>02</span><p>Маршрут</p></div>
            <p>Семь последовательных решений</p>
            <h2>От прожитого года<br />к первому действию</h2>
          </div>
          <div className="dayGrid">
            {days.map(([number, title, text]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </section>

        <section className="methodSection">
          <div className="sectionLabel"><span>03</span><p>Метод</p></div>
          <div className="methodHeadline"><p>Система не принимает решения за вас</p><h2>Четыре роли.<br />Одна карта.</h2></div>
          <div className="roleTable">
            <article><span>Татьяна</span><p>Ведёт практики закрытия года и удерживает смысл маршрута.</p></article>
            <article><span>Плагин</span><p>Рассчитывает личный прогноз и выделяет важные периоды.</p></article>
            <article><span>Планировщик</span><p>Связывает цели, сроки и ресурсы, предлагает варианты очередности.</p></article>
            <article><span>Вы</span><p>Проверяете факты, подтверждаете выбор и решаете, что попадёт в календарь.</p></article>
          </div>
        </section>

        <section className="hostSection">
          <div className="hostName"><span>Автор и ведущая</span><h2>Татьяна<br />Абдулаева</h2></div>
          <blockquote>«Не прожить год по чужой схеме. Собрать свою — и уметь её менять».</blockquote>
          <p>Нумеролог, таролог и эксперт по продвижению и продажам в мягких нишах. Соединяет символические методы со здравым смыслом и практическими решениями.</p>
        </section>

        <section className="tariffsSection" id="tariffs">
          <div className="tariffHeading">
            <div className="sectionLabel light"><span>04</span><p>Участие</p></div>
            <h2>Два способа<br />пройти маршрут</h2>
            <p>{siteConfig.salesOpen ? `Самостоятельный тариф — 5 990 ₽. С поддержкой — 7 990 ₽. Продажи закрываются ${siteConfig.salesClose}.` : 'Продажи закрыты. Программа уже началась.'}</p>
          </div>
          <div className="tariffColumns"><Tariff type="self" /><Tariff type="support" /></div>
          <p className="aiNote"><b>ИИ-агент входит в оба тарифа.</b> Для работы с ним нужна действующая платная подписка ChatGPT. Подписка приобретается отдельно и не входит в стоимость программы.</p>
          <p className="limitNote">{siteConfig.salesOpen ? 'Старт программы — 15 декабря. Выберите удобный формат участия.' : 'Регистрация и оплата больше недоступны.'}</p>
        </section>

        <section className="faqSection">
          <div className="sectionLabel"><span>05</span><p>Вопросы</p></div>
          <h2>Перед тем,<br />как выбрать</h2>
          <div className="faqList">
            {faq.map(([question, answer], index) => <article key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><b>{openFaq === index ? '−' : '+'}</b></button>{openFaq === index && <p>{answer}</p>}</article>)}
          </div>
        </section>
      </main>

      <footer>
        <a className="wordmark footerMark" href="#top"><span>TA</span><b>ГОД НА МИЛЛИОН</b></a>
        <div><a href={siteConfig.offerUrl} target="_blank" rel="noreferrer">Оферта</a><a href={siteConfig.privacyUrl} target="_blank" rel="noreferrer">Политика</a><a href={siteConfig.consentUrl} target="_blank" rel="noreferrer">Согласие</a></div>
        <p>© 2026 · Татьяна Абдулаева</p>
      </footer>
    </div>
  )
}

export default App
