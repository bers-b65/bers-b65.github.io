import elemetrix from "../../assets/images/elemetrix.gif";
import iconPHP from "../../assets/images/icon-php-100p.png";
import iconVanillaJS from "../../assets/images/icon-vanillajs-100p.png";
import iconJQuery from "../../assets/images/icon-jquery-100p.png";
import iconSQL from "../../assets/images/icon-sql-100p.png";
import iconMySQL from "../../assets/images/icon-mysql-100p.png";
import iconBootstrap from "../../assets/images/icon-bootstrap-100p.png";
import iconCSS from "../../assets/images/icon-css-100p.png";
import iconHTML from "../../assets/images/icon-html-100p.png";
import elemetrixAdditionalFirst from "../../assets/images/elemetrix-additional-first.gif";
import elemetrixAdditionalSecond from "../../assets/images/elemetrix-additional-second.gif";

const techStack = [
  { href: "https://www.php.net/", src: iconPHP, alt: "PHP" },
  { href: "https://dev.mysql.com/doc/refman/8.4/en/sql-statements.html", src: iconSQL, alt: "SQL" },
  { href: "https://www.w3.org/wiki/Javascript", src: iconVanillaJS, alt: "JavaScript" },
  { href: "https://www.w3.org/Style/CSS/", src: iconCSS, alt: "CSS" },
  { href: "https://html.spec.whatwg.org/multipage/", src: iconHTML, alt: "HTML" },
  { href: "https://dev.mysql.com/", src: iconMySQL, alt: "MySQL" },
  { href: "https://jquery.com/", src: iconJQuery, alt: "jQuery" },
  { href: "https://getbootstrap.com/", src: iconBootstrap, alt: "Bootstrap" },
];

const gallery = [
  { src: elemetrixAdditionalFirst, caption: "1/2. Описания стандартных услуг на сайте проекта" },
  { src: elemetrixAdditionalSecond, caption: "2/2. Текстово-графический контент: форма заказа и информационные блоки" },
];

function ElemetrixContent() {
  return (
    <article className="space-y-5 text-sm leading-6 text-gray-200">
      <header className="rounded-2xl bg-neutral-900 p-4 text-center">
        <img className="mx-auto mb-4 w-full rounded-xl border border-neutral-700" src={elemetrix} alt="ELEMETRIX.ORG" />
        <h2 className="text-3xl font-bold text-gray-50">ELEMETRIX.ORG</h2>
        <p className="mt-1 text-sm text-gray-400">Начальное название: STATZAKAZ</p>
        <p className="mt-2 text-base text-gray-300">Начало разработки: 2018 г.</p>
      </header>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Краткое описание проекта</h3>
        <p>
          Платный сервис для специалистов в сферах, где применимы статистический анализ, обработка и визуализация
          данных. Главная цель проекта состояла в снижении информационной неопределенности при принятии решений.
        </p>
      </section>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Технологии</h3>
        <div className="grid grid-cols-4 gap-3">
          {techStack.map((tech) => (
            <a key={tech.alt} target="_blank" rel="noopener noreferrer" href={tech.href} className="rounded-xl bg-slate-700 p-2">
              <img className="mx-auto size-11 object-contain" src={tech.src} alt={tech.alt} />
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Краткая история проекта</h3>
        <p>
          Активное развитие проекта происходило за счет рекламных кампаний в Яндекс.Директ и Google Ads, а также
          продвижения через базу знаний и бесплатные статьи.
        </p>
        <p className="mt-3">
          Значительная часть заказов поступала от студентов гуманитарных дисциплин, которым требовалась помощь с
          математической частью курсовых и дипломных работ.
        </p>
        <p className="mt-3">
          Закрытие проекта совпало с трудоустройством на позицию менеджера-аналитика в сфере интернет-торговли,
          что стало ключевым практическим результатом этого эксперимента.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="px-1 text-lg font-semibold text-gray-50">Визуальный контент</h3>
        {gallery.map((item) => (
          <figure key={item.caption} className="rounded-2xl bg-neutral-900 p-3">
            <img className="w-full rounded-xl border border-neutral-700" src={item.src} alt={item.caption} />
            <figcaption className="mt-3 text-center text-sm font-semibold text-gray-300">{item.caption}</figcaption>
          </figure>
        ))}
      </section>
    </article>
  );
}

export default ElemetrixContent;
