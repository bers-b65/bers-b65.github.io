import mpwh from "../../assets/images/mpwh.gif";
import iconJava from "../../assets/images/icon-java-100p.png";
import iconVanillaJS from "../../assets/images/icon-vanillajs-100p.png";
import iconReactNative from "../../assets/images/icon-react-native-100p.png";
import iconPython from "../../assets/images/icon-python-100p.png";
import iconSQL from "../../assets/images/icon-sql-100p.png";

const techStack = [
  { href: "https://www.java.com/ru/", src: iconJava, alt: "Java" },
  { href: "https://www.w3.org/wiki/Javascript", src: iconVanillaJS, alt: "JavaScript" },
  { href: "https://reactnative.dev/", src: iconReactNative, alt: "React Native" },
  { href: "https://www.python.org/", src: iconPython, alt: "Python" },
  { href: "https://dev.mysql.com/doc/refman/8.4/en/sql-statements.html", src: iconSQL, alt: "SQL" },
];

function MPWHContent() {
  return (
    <article className="space-y-5 text-sm leading-6 text-gray-200">
      <header className="rounded-2xl bg-neutral-900 p-4 text-center">
        <img className="mx-auto mb-4 w-full rounded-xl border border-neutral-700" src={mpwh} alt="MPWareHouse" />
        <h2 className="text-3xl font-bold text-gray-50">MPWareHouse</h2>
        <p className="mt-2 text-base text-gray-300">Начало разработки: 2025 г.</p>
      </header>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Краткое описание проекта</h3>
        <p>
          Программное решение для сотрудников склада, позволяющее оперативно получать актуальные данные для подготовки
          заказов и поставок во все маркетплейсы из одного источника.
        </p>
        <p className="mt-3">
          Проект ориентирован на компании с большим числом кабинетов и магазинов на маркетплейсах, разными
          организациями, ИП и моделями взаимодействия.
        </p>
        <p className="mt-3">
          Сборочные листы, подтверждение готовности заказов, отгрузочные документы и другие складские операции должны
          быть доступны в одном месте с удобством запуска на ТСД или смартфоне.
        </p>
      </section>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Статус и ограничения</h3>
        <p className="font-semibold text-gray-100">
          На данном этапе информация о проекте лимитирована ради сохранения конфиденциальности.
        </p>
        <p className="mt-3">
          MVP-версия клиента для ТСД написана на Java с использованием web-технологий, а клиент для более новых
          смартфонов реализуется на React Native.
        </p>
      </section>

      <section className="rounded-2xl bg-neutral-900 p-4">
        <h3 className="mb-3 text-lg font-semibold text-gray-50">Технологии</h3>
        <div className="grid grid-cols-3 gap-3">
          {techStack.map((tech) => (
            <a key={tech.alt} target="_blank" rel="noopener noreferrer" href={tech.href} className="rounded-xl bg-slate-700 p-2">
              <img className="mx-auto size-11 object-contain" src={tech.src} alt={tech.alt} />
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}

export default MPWHContent;
