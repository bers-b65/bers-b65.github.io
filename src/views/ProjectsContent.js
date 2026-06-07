
import { useState } from "react";

import { Card, Table, Button, Modal } from "flowbite-react";
import { IoBriefcase, IoAlbums, IoCaretBack, IoCaretForward, IoCaretDown } from "react-icons/io5";
import { MdOutlineLibraryBooks } from "react-icons/md";

import { BrowserView, MobileView } from 'react-device-detect';

import RobustyContent from "./modalContent/RobustyContent";
import ElemetrixContent from "./modalContent/ElemetrixContent";
import RCLHContent from "./modalContent/RCLHContent";
import MPWHContent from "./modalContent/MPWHContent";
import OtherWorksContent from "./modalContent/OtherWorksContent";
import MobileRobustyContent from "./mobileContent/RobustyContent";
import MobileElemetrixContent from "./mobileContent/ElemetrixContent";
import MobileRCLHContent from "./mobileContent/RCLHContent";
import MobileMPWHContent from "./mobileContent/MPWHContent";
import MobileOtherWorksContent from "./mobileContent/OtherWorksContent";

import imgOtherWorks from "../assets/images/imgholder.png";

function ProjectsContent() {

  const [openModal, setOpenModal] = useState(false);
  const [contentRobusty, setContentRobusty] = useState(false);
  const [contentElemetrix, setContentElemetrix] = useState(false);
  const [contentRCLH, setContentRCLH] = useState(false);
  const [contentMPWH, setContentMPWH] = useState(false);
  const [mobileContent, setMobileContent] = useState("robusty");

  const selectContentRobusty = () => { setContentRobusty(true); setContentElemetrix(false); setContentRCLH(false); setContentMPWH(false); };
  const selectContentElemetrix = () => { setContentElemetrix(true); setContentRobusty(false); setContentRCLH(false); setContentMPWH(false); };
  const selectContentRCLH = () => { setContentRCLH(true); setContentRobusty(false); setContentElemetrix(false); setContentMPWH(false); };
  const selectContentMPWH = () => { setContentMPWH(true); setContentRobusty(false); setContentElemetrix(false); setContentRCLH(false); };
  const modalRobusty  = (event) => { event.preventDefault(); setOpenModal(true); selectContentRobusty(); };
  const modalElemetrix  = (event) => { event.preventDefault(); setOpenModal(true); selectContentElemetrix(); };
  const modalRCLH  = (event) => { event.preventDefault(); setOpenModal(true); selectContentRCLH(); };
  const modalMPWH  = (event) => { event.preventDefault(); setOpenModal(true); selectContentMPWH(); };
  const modalOtherWorksContent = (event) => { event.preventDefault(); setOpenModal(true); setContentRobusty(false); setContentElemetrix(false); setContentRCLH(false); setContentMPWH(false); };
  const changetoRobusty =  (event) => { event.preventDefault(); document.getElementById('modal-body-area')?.scrollTo(0, 0); selectContentRobusty(); };
  const changetoElemetrix =  (event) => { event.preventDefault(); document.getElementById('modal-body-area')?.scrollTo(0, 0); selectContentElemetrix(); };
  const changetoRCLH =  (event) => { event.preventDefault(); document.getElementById('modal-body-area')?.scrollTo(0, 0); selectContentRCLH(); };
  const changetoMPWH =  (event) => { event.preventDefault(); document.getElementById('modal-body-area')?.scrollTo(0, 0); selectContentMPWH(); };

  const selectMobileContent = (event, nextContent) => {
    event.preventDefault();
    setMobileContent(nextContent);
    window.requestAnimationFrame(() => {
      document.getElementById("mobile-project-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const mobileProjectButtonClass = (contentName) =>
    `w-full rounded-xl border p-4 text-left transition ${
      mobileContent === contentName
        ? "border-cyan-400 bg-neutral-900 text-gray-50 shadow-lg shadow-cyan-950/40"
        : "border-neutral-600 bg-neutral-950 text-gray-100"
    }`;

  const renderMobileProjectContent = () => {
    if (mobileContent === "mpwh") return <MobileMPWHContent />;
    if (mobileContent === "elemetrix") return <MobileElemetrixContent />;
    if (mobileContent === "rclh") return <MobileRCLHContent />;
    if (mobileContent === "otherWorks") return <MobileOtherWorksContent />;
    return <MobileRobustyContent />;
  };
     
  return (
    <>
      <BrowserView>
        <div className="py-1.5 my-6 bg-neutral-900 rounded-xl">
            <h2 className="sm:text-xl md:text-2xl my-3 text-gray-50 flex flex-row ml-3 justify-center items-center">
                <MdOutlineLibraryBooks size={28} className="mr-3" />
                Проекты
            </h2>
        </div>
        {/* <div className="flex flex-row gap-4">
        </div> */}
        <div className="flex flex-row gap-4">
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-500">
                <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                  <IoBriefcase size={30} className="mr-3" />
                  Самостоятельные проекты
                </h3>
            <Table>
              <Table.Head>
                <Table.HeadCell className="bg-neutral-600 text-gray-300">Название</Table.HeadCell>
                <Table.HeadCell className="bg-neutral-600 text-gray-300">Тип проекта</Table.HeadCell>
                <Table.HeadCell className="bg-neutral-600 text-gray-300">Статус разработки</Table.HeadCell>
              </Table.Head>
              <Table.Body className="divide-y">
                <Table.Row onClick={ modalRobusty } className="cursor-pointer ml-5 border-gray-700 bg-neutral-950 hover:bg-neutral-900" size={22}>
                  <Table.Cell className="whitespace-nowrap font-medium text-white">
                    ROBUSTY
                  </Table.Cell>
                  <Table.Cell className="text-gray-400">Экспериментальный, коммерческий</Table.Cell>
                  <Table.Cell className="text-cyan-500">В процессе</Table.Cell>
                </Table.Row>
                <Table.Row onClick={ modalMPWH } className="cursor-pointer ml-5 border-gray-700 bg-neutral-950 hover:bg-neutral-900" size={22}>
                  <Table.Cell className="whitespace-nowrap font-medium text-white">
                    MPWH (MPWarehouse)
                  </Table.Cell>
                  <Table.Cell className="text-gray-400">Полностью коммерческий</Table.Cell>
                  <Table.Cell className="text-emerald-500">Завершена</Table.Cell>
                </Table.Row>
                <Table.Row onClick={ modalElemetrix } className="cursor-pointer ml-5 border-gray-700 bg-neutral-950 hover:bg-neutral-900" size={22}>
                  <Table.Cell className="whitespace-nowrap font-medium text-white">
                    ELEMETRIX.ORG
                  </Table.Cell>
                  <Table.Cell className="text-gray-400">Коммерческий, экспериментальный</Table.Cell>
                  <Table.Cell className="text-emerald-500">Завершена</Table.Cell>
                </Table.Row>
                <Table.Row onClick={ modalRCLH } className="cursor-pointer ml-5 border-gray-700 bg-neutral-950 hover:bg-neutral-900" size={22}>
                  <Table.Cell className="whitespace-nowrap font-medium text-white">
                    RCLH Employees' App
                  </Table.Cell>
                  <Table.Cell className="text-gray-400">Внутриорганизационный</Table.Cell>
                  <Table.Cell className="text-emerald-500">Завершена</Table.Cell>
                </Table.Row>
              </Table.Body>
            </Table>
            </Card>
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-500">
              <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                <IoAlbums size={30} className="mr-3" />
                Прочие работы
                </h3>
                <div onClick={ modalOtherWorksContent } className="cursor-pointer hover:animate-pulse">
                    <img className="mt-1 rounded-3xl border-4 border-neutral-950" src={imgOtherWorks} alt="Прочие работы" />
                </div>
                <div className="text-center text-sm font-semibold text-gray-300">(нажмите на изображение выше для открытия окна показа слайдов)</div>
            </Card>
        </div>
        <Modal show={openModal} onClose={() => setOpenModal(false)} size="7xl">
            <Modal.Body id="modal-body-area" className="bg-neutral-800 text-gray-100 scrollable">
            { contentRobusty ? ( <RobustyContent /> ) : contentElemetrix ? ( <ElemetrixContent /> ) : contentRCLH ? ( <RCLHContent /> ) : contentMPWH ? (<MPWHContent />) : ( <OtherWorksContent /> )  } 
            </Modal.Body>
            <Modal.Footer className="bg-neutral-700 border-neutral-500 flex justify-center">
            { contentRobusty || contentElemetrix || contentRCLH || contentMPWH ? (<>
                <Button onClick={ contentRobusty ? changetoRCLH : contentMPWH ? changetoRobusty : contentElemetrix ? changetoMPWH : contentRCLH ? changetoElemetrix : (null) } className="px-16 bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                  <IoCaretBack size={22} className="mr-3" />
                  Предыдущий
                </Button>
                <Button onClick={() => setOpenModal(false)} className="px-16 bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                  <IoCaretDown size={22} className="mr-3" />
                  Скрыть
                </Button>
                <Button onClick={ contentRobusty ? changetoMPWH : contentMPWH ? changetoElemetrix : contentElemetrix ? changetoRCLH : contentRCLH ? changetoRobusty : (null) } className="px-16 bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                  <IoCaretForward size={22} className="mr-3" />
                  Следующий
                </Button>
            </>) : ( <>
                <Button onClick={() => setOpenModal(false)} className="px-16 bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                  <IoCaretDown size={22} className="mr-3" />
                  Скрыть
                </Button>
            </> ) }
            </Modal.Footer>
        </Modal>
      </BrowserView>
        <MobileView>
            <div className="my-6 rounded-xl bg-neutral-900 pb-4">
                <h2 className="flex flex-row items-center justify-center py-5 text-xl text-gray-50">
                    <MdOutlineLibraryBooks size={28} className="mr-3" />
                    Проекты
                </h2>
                <div className="mx-3 rounded-2xl bg-neutral-800 p-3">
                    <h3 className="mb-4 flex flex-row items-center border-b border-gray-500 pb-3 text-base text-gray-50">
                        <IoBriefcase size={28} className="mr-3 shrink-0" />
                        Самостоятельные проекты
                    </h3>
                    <div className="flex flex-col gap-3">
                        <button onClick={(event) => selectMobileContent(event, "robusty")} className={mobileProjectButtonClass("robusty")}>
                            <span className="block text-lg font-semibold">ROBUSTY</span>
                            <span className="mt-1 block text-sm text-gray-400">Экспериментальный, коммерческий</span>
                            <span className="mt-2 block text-sm font-medium text-cyan-500">В процессе</span>
                        </button>
                        <button onClick={(event) => selectMobileContent(event, "mpwh")} className={mobileProjectButtonClass("mpwh")}>
                            <span className="block text-lg font-semibold">MPWH (MPWarehouse)</span>
                            <span className="mt-1 block text-sm text-gray-400">Полностью коммерческий</span>
                            <span className="mt-2 block text-sm font-medium text-emerald-500">Завершена</span>
                        </button>
                        <button onClick={(event) => selectMobileContent(event, "elemetrix")} className={mobileProjectButtonClass("elemetrix")}>
                            <span className="block text-lg font-semibold">ELEMETRIX.ORG</span>
                            <span className="mt-1 block text-sm text-gray-400">Коммерческий, экспериментальный</span>
                            <span className="mt-2 block text-sm font-medium text-emerald-500">Завершена</span>
                        </button>
                        <button onClick={(event) => selectMobileContent(event, "rclh")} className={mobileProjectButtonClass("rclh")}>
                            <span className="block text-lg font-semibold">RCLH Employees' App</span>
                            <span className="mt-1 block text-sm text-gray-400">Внутриорганизационный</span>
                            <span className="mt-2 block text-sm font-medium text-emerald-500">Завершена</span>
                        </button>
                    </div>
                </div>
                <div className="mx-3 mt-4 rounded-2xl bg-neutral-800 p-3">
                    <h3 className="mb-4 flex flex-row items-center border-b border-gray-500 pb-3 text-base text-gray-50">
                        <IoAlbums size={28} className="mr-3 shrink-0" />
                        Прочие работы
                    </h3>
                    <button onClick={(event) => selectMobileContent(event, "otherWorks")} className={mobileProjectButtonClass("otherWorks")}>
                        <img className="mb-3 w-full rounded-xl border border-neutral-700" src={imgOtherWorks} alt="Прочие работы" />
                        <span className="block text-lg font-semibold">Некоторые из прочих работ</span>
                        <span className="mt-1 block text-sm text-gray-400">Краткая демонстрация по слайдам</span>
                    </button>
                </div>
            </div>
            <section id="mobile-project-content" className="mb-8 scroll-mt-4 rounded-2xl bg-neutral-800 p-3 text-gray-100">
                {renderMobileProjectContent()}
            </section>
        </MobileView>
    </>
 );
}

  export default ProjectsContent;
