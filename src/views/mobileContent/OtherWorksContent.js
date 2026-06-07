import ainv from "../../assets/images/ainv.gif";
import cryptodon from "../../assets/images/cryptodon.png";
import ics from "../../assets/images/ics.gif";
import iansh from "../../assets/images/iansh.gif";
import finai from "../../assets/images/finai.gif";

const works = [
  {
    src: ainv,
    title: '1/5. Лендинг "AINV.TECH"',
    description: "Название и логотип проекта изменены ради конфиденциальности. Работа выполнена для заказчика на LaborX.",
  },
  {
    src: ics,
    title: '2/5. Лендинг "ICS"',
    description: "Название и логотип проекта изменены ради конфиденциальности. Работа выполнена для заказчика на фриланс-площадке.",
  },
  {
    src: cryptodon,
    title: "3/5. Криптовалютные модальные окна",
    description: "Модальные окна с приемом криптовалюты для заказчика на зарубежной фриланс-площадке LaborX.",
  },
  {
    src: finai,
    title: "4/5. Алгоритм персонального продвижения",
    description:
      "Разработка и тестирование алгоритма подбора релевантных активов для пользователей инвестиционной платформы.",
  },
  {
    src: iansh,
    title: '5/5. Образовательный сайт "In-a-Nutshell"',
    description: "Название и логотип проекта изменены ради конфиденциальности. Работа выполнена для заказчика на фриланс-площадке.",
  },
];

function OtherWorksContent() {
  return (
    <article className="space-y-5 text-sm leading-6 text-gray-200">
      <header className="rounded-2xl bg-neutral-900 p-4 text-center">
        <h2 className="text-3xl font-bold text-gray-50">Прочие работы</h2>
        <p className="mt-2 text-base text-gray-300">Краткая демонстрация отдельных проектов</p>
      </header>

      <section className="space-y-4">
        {works.map((work) => (
          <figure key={work.title} className="rounded-2xl bg-neutral-900 p-3">
            <img className="w-full rounded-xl border border-neutral-700" src={work.src} alt={work.title} />
            <figcaption className="mt-3">
              <h3 className="text-base font-semibold text-gray-50">{work.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{work.description}</p>
            </figcaption>
          </figure>
        ))}
      </section>
    </article>
  );
}

export default OtherWorksContent;
