import robusty from "../../assets/images/robusty.gif";
import iconVanillaJS from "../../assets/images/icon-vanillajs-100p.png";
import iconReact from "../../assets/images/icon-react-100p.png";
import iconPython from "../../assets/images/icon-python-100p.png";
import iconFlowbiteReact from "../../assets/images/icon-flowbite-react-100p.png";
import iconElectron from "../../assets/images/icon-electron-100p.png";
import iconMathJS from "../../assets/images/icon-mathjs-100p.png";
import iconTailwind from "../../assets/images/icon-tailwind-100p.png";
import iconAxios from "../../assets/images/icon-axios-100p.png";
import robustyAdditionalFirst from "../../assets/images/robusty-additional-first.gif";
import robustyAdditionalSecond from "../../assets/images/robusty-additional-second.gif";
import robustyAdditionalThird from "../../assets/images/robusty-additional-third.gif";
import robustyAdditionalFourth from "../../assets/images/robusty-additional-fourth.gif";

const techStack = [
  { href: "https://www.w3.org/wiki/Javascript", src: iconVanillaJS, alt: "JavaScript" },
  { href: "https://react.dev/", src: iconReact, alt: "React" },
  { href: "https://tailwindcss.com/", src: iconTailwind, alt: "Tailwind CSS" },
  { href: "https://flowbite-react.com/", src: iconFlowbiteReact, alt: "Flowbite React" },
  { href: "https://axios-http.com/", src: iconAxios, alt: "Axios" },
  { href: "https://mathjs.org/", src: iconMathJS, alt: "MathJS" },
  { href: "https://www.python.org/", src: iconPython, alt: "Python" },
  { href: "https://www.electronjs.org/ru/", src: iconElectron, alt: "Electron" },
];

const gallery = [
  { src: robustyAdditionalFirst, caption: "1/4. Интерфейс добавления нового проекта" },
  { src: robustyAdditionalSecond, caption: "2/4. Внутри одного из типов проектов (ресурсо-монетизация)" },
  { src: robustyAdditionalThird, caption: "3/4. Демонстрация инструмента для моделирования и прогнозирования данных" },
  { src: robustyAdditionalFourth, caption: '4/4. Внутреннее мини-приложение "Задачи"' },
];

function RobustyContent() {
  return (
    <article className="space-y-5 text-sm leading-6 text-gray-200">
      <header className="rounded-2xl bg-neutral-900 p-4 text-center">
        <img className="mx-auto mb-4 w-full rounded-xl border border-neutral-700" src={robusty} alt="ROBUSTY" />
        <h2 className="text-3xl font-bold text-gray-50">ROBUSTY</h2>
        <p className="mt-2 text-base text-gray-300">Начало разработки: 2024 г.</p>
      </header>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Краткое описание проекта</h3>
        <p>
          Многофункциональное десктопное приложение, предназначенное для мониторинга, аналитики и управления
          большинством аспектов деятельности коммерческой организации и функционирования бизнес-проектов.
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
          Разработка мотивирована потребностью закрепить знания и собрать освоенные инструменты в единое решение,
          которое можно будет использовать как основу для будущих приложений и отдельных компонентов.
        </p>
        <p className="mt-3">
          Изначально десктопная версия планировалась через NW.js, затем проект был перенесен на neuJS
          (Neutralino), а после переосмысления концепции выбор был сделан в пользу Electron.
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

export default RobustyContent;
