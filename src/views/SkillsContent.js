import { Card } from "flowbite-react";

import { IoSchool } from "react-icons/io5";
import { FaChartBar, FaCode } from "react-icons/fa";
import { BsFileRichtext } from "react-icons/bs";

import { BrowserView, MobileView } from 'react-device-detect';

function SkillsContent() {
  
  return (
    <>
      <BrowserView>
        <div className="py-1.5 my-6 bg-neutral-900 rounded-xl">
            <h2 className="sm:text-xl md:text-2xl my-3 text-gray-50 flex flex-row ml-3 justify-center items-center">
                <IoSchool size={28} className="mr-3" />
                Навыки
            </h2>
        </div>
        <div className="flex flex-row gap-4">
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-600">
                <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                    <FaCode size={30} className="mr-3" />
                    IT: веб-разработка и программирование
                </h3>
                <p className="text-base mx-6 pb-4 border-b border-gray-400 border-dotted text-gray-200">
                    Вот уже более 7 лет я занимаюсь созданием как простых сайтов-лендингов, так и многофункциональных приложений для большинства платформ и ОС (в основном: Web, Windows и Android) самостоятельно и по требованиям заказчиков.
                </p>
                <p className="mx-6 text-gray-300 italic text-sm">
                    Моё становление в программировании началось с изучения языков <a target="_blank" rel="noopener noreferrer" className="font-medium underline text-teal-700" href="https://www.php.net/">PHP</a> и <a target="_blank" rel="noopener noreferrer" className="font-medium underline text-teal-700" href="https://www.python.org/">Python</a> (наряду с HTML, CSS и JS для вёрстки). С развитием JavaScript'а до полноценного инструмента разработки приложений любого вида сложности – я углубился в освоение множества его фреймворков, о чём подробнее можно узнать в разделе "Проекты".
                </p>
            </Card>
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-600">
              <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                  <FaChartBar size={30} className="mr-3" />
                  Аналитика данных и их систематизация
              </h3>
              <p className="text-base mx-6 pb-4 border-b border-gray-400 border-dotted text-gray-200">
                  Умею искать закономерности и тенденции, моделировать объекты исследования на основе имеющихся эмпирических данных, автоматизировать необходимые для этого расчетно-вычислительные операции, применяя данные навыки в оптимизации бизнес-процессов.
              </p>
              <p className="mx-6 text-gray-300 italic text-sm">
                  Считаю, т.к. убежден на практике, что количественно измерить, вероятностно оценить, либо алгоритмически представить – можно практически всё, что угодно, нередко пользуясь при этом даже ограниченным числом известных фактов и исходных данных.
              </p>
            </Card>
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-600">
              <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                  <BsFileRichtext size={30} className="mr-3" />
                  Контент и базовый графический дизайн
              </h3>
              <p className="text-base mx-6 pb-4 border-b border-gray-400 border-dotted text-gray-200">
                  Периодически (при наполнении контентом собственных проектов или выполнении заказов от клиентов, а также по отдельным поручениям руководства в случаях наёмной работы) мне нередко приходлось заниматься написанием текстов и статей, их улучшением и SEO-обработкой, рисованием простых баннеров и инфографик, а также созданием презентаций и прочих визуальных материалов.
              </p>
              <p className="mx-6 text-gray-300 italic text-sm">
                  Таким образом, всё, что касается визуализации в рамках основных моих профилей (разработка и аналитика) – мне даётся без труда.
              </p>
            </Card>
        </div>
      </BrowserView>
          <MobileView>
              <div className="py-1.5 my-6 bg-neutral-900 rounded-xl">
                  <h2 className="sm:text-xl md:text-2xl my-3 text-gray-50 flex flex-row ml-3 justify-center items-center">
                      <IoSchool size={28} className="mr-3" />
                      Навыки
                  </h2>
                  <div className="pt-4 bg-neutral-800">
                      <h3 className="sm:text-base md:text-xl text-gray-50 flex flex-row m-3 pb-4 border-b border-gray-300">
                          <FaCode size={30} className="mr-3" />
                          IT: веб-разработка и программирование
                      </h3>
                      <p className="sm:text-sm md:text-lg mx-6 pb-1.5 border-b border-gray-400 border-dotted text-gray-200">
                          Вот уже более 7 лет я занимаюсь созданием как простых сайтов-лендингов, так и многофункциональных приложений для большинства платформ и ОС (в основном: Web, Windows и Android) самостоятельно и по требованиям заказчиков.
                      </p>
                      <p className="mx-6 mt-1.5 text-gray-300 italic text-sm">
                          Моё становление в программировании началось с изучения языков <a target="_blank" rel="noopener noreferrer" className="font-medium underline text-teal-700" href="https://www.php.net/">PHP</a> и <a target="_blank" rel="noopener noreferrer" className="font-medium underline text-teal-700" href="https://www.python.org/">Python</a> (наряду с HTML, CSS и JS для вёрстки). С развитием JavaScript'а до полноценного инструмента разработки приложений любого вида сложности – я углубился в освоение множества его фреймворков, о чём подробнее можно узнать в разделе "Проекты".
                      </p>
                  </div>
                  <div className="py-2 bg-neutral-800">
                      <h3 className="py-4 sm:text-base md:text-xl m-3 text-gray-50 flex flex-row border-y border-gray-300">
                          <FaChartBar size={30} className="mr-3" />
                          Аналитика данных и их систематизация
                      </h3>
                      <p className="sm:text-sm md:text-lg mx-6 pb-1.5 border-b border-gray-400 border-dotted text-gray-200">
                          Умею искать закономерности и тенденции, моделировать объекты исследования на основе имеющихся эмпирических данных, автоматизировать необходимые для этого расчетно-вычислительные операции, применяя данные навыки в оптимизации бизнес-процессов.
                      </p>
                      <p className="mx-6 mt-1.5 text-gray-300 italic text-sm">
                          Считаю, т.к. убежден на практике, что количественно измерить, вероятностно оценить, либо алгоритмически представить – можно практически всё, что угодно, нередко пользуясь при этом даже ограниченным числом известных фактов и исходных данных.
                      </p>
                  </div>
                  <div className="py-2 bg-neutral-800 rounded-b-xl">
                      <h3 className="py-4 sm:text-base md:text-xl m-3 text-gray-50 flex flex-row border-y border-gray-300">
                          <BsFileRichtext size={30} className="mr-3" />
                          Контент и базовый графический дизайн
                      </h3>
                      <p className="sm:text-sm md:text-lg mx-6 pb-1.5 border-b border-gray-400 border-dotted text-gray-200">
                          Периодически (при наполнении контентом собственных проектов или выполнении заказов от клиентов, а также по отдельным поручениям руководства в случаях наёмной работы) мне нередко приходлось заниматься написанием текстов и статей, их улучшением и SEO-обработкой, рисованием простых баннеров и инфографик, а также созданием презентаций и прочих визуальных материалов.
                      </p>
                      <p className="mx-6 mt-1.5 text-gray-300 italic text-sm">
                          Таким образом, всё, что касается визуализации в рамках основных моих профилей (разработка и аналитика) – мне даётся без труда.
                      </p>
                  </div>
              </div>
          </MobileView>
        </>
    );
  }

  export default SkillsContent;