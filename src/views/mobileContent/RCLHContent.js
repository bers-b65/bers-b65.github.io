import rclh from "../../assets/images/rclh.gif";
import iconPWA from "../../assets/images/icon-pwa-100p.png";
import iconPHP from "../../assets/images/icon-php-100p.png";
import iconVanillaJS from "../../assets/images/icon-vanillajs-100p.png";
import iconJQuery from "../../assets/images/icon-jquery-100p.png";
import iconSQL from "../../assets/images/icon-sql-100p.png";
import iconMySQL from "../../assets/images/icon-mysql-100p.png";
import iconBootstrap from "../../assets/images/icon-bootstrap-100p.png";
import iconCSS from "../../assets/images/icon-css-100p.png";
import iconHTML from "../../assets/images/icon-html-100p.png";

import rclhAdditionalFirst from "../../assets/images/rclh-additional-first.png";
import rclhAdditionalSecond from "../../assets/images/rclh-additional-second.png";
import rclhAdditionalThird from "../../assets/images/rclh-additional-third.png";
import rclhAdditionalFourth from "../../assets/images/rclh-additional-fourth.png";
import rclhAdditionalFifth from "../../assets/images/rclh-additional-fifth.png";
import rclhAdditionalSixth from "../../assets/images/rclh-additional-sixth.png";

const techStack = [
  { href: "https://www.php.net/", src: iconPHP, alt: "PHP" },
  { href: "https://dev.mysql.com/doc/refman/8.4/en/sql-statements.html", src: iconSQL, alt: "SQL" },
  { href: "https://www.w3.org/wiki/Javascript", src: iconVanillaJS, alt: "JavaScript" },
  { href: "https://www.w3.org/Style/CSS/", src: iconCSS, alt: "CSS" },
  { href: "https://html.spec.whatwg.org/multipage/", src: iconHTML, alt: "HTML" },
  { href: "https://dev.mysql.com/", src: iconMySQL, alt: "MySQL" },
  { href: "https://jquery.com/", src: iconJQuery, alt: "jQuery" },
  { href: "https://getbootstrap.com/", src: iconBootstrap, alt: "Bootstrap" },
  { href: "https://web.dev/explore/progressive-web-apps", src: iconPWA, alt: "PWA" },
];

const gallery = [
  { src: rclhAdditionalFirst, caption: "1/6. Слайд из презентации идеи проекта" },
  { src: rclhAdditionalSecond, caption: "2/6. Слайд из презентации идеи проекта" },
  { src: rclhAdditionalSixth, caption: "3/6. Слайд из презентации идеи проекта" },
  { src: rclhAdditionalFourth, caption: "4/6. Слайд из презентации идеи проекта" },
  { src: rclhAdditionalThird, caption: "5/6. Слайд из презентации идеи проекта" },
  { src: rclhAdditionalFifth, caption: "6/6. Слайд из презентации идеи проекта" },
];

function RCLHContent() {
  return (
    <article className="space-y-5 text-sm leading-6 text-gray-200">
      <header className="rounded-2xl bg-neutral-900 p-4 text-center">
        <img className="mx-auto mb-4 w-full rounded-xl border border-neutral-700" src={rclh} alt="RCLH Employees' App" />
        <h2 className="text-3xl font-bold text-gray-50">RCLH Employees' App</h2>
        <p className="mt-1 text-sm text-gray-400">Приложение для сотрудников</p>
        <p className="mt-2 text-base text-gray-300">Начало разработки: 2019 г.</p>
      </header>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Краткое описание проекта</h3>
        <p>
          Кросплатформенное веб-приложение для отдела продаж и event-менеджмента пятизвездочного отеля. Основная
          задача состояла в снижении влияния человеческого фактора и автоматизации повторяющихся действий.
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
          На этапе планирования и презентации руководству были приняты ключевые решения по будущей функциональности,
          хотя изначально идея рассматривалась прежде всего как помощь отделу event-менеджмента.
        </p>
        <p className="mt-3">
          Приложение практически полностью было написано самостоятельно. После завершения разработки исходный код,
          документация и приложение стали собственностью заказчика.
        </p>
        <p className="mt-3">
          Позднее выполнялись доработки и поддержка, а в 2022 г. задачи были переданы IT-отделу отеля вместе с
          документацией и инструкциями.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="px-1 text-lg font-semibold text-gray-50">Слайды презентации</h3>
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

export default RCLHContent;
