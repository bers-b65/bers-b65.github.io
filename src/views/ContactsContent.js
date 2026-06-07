import { useState } from "react";
import { Card, Button, Modal } from "flowbite-react";
import copy from 'copy-to-clipboard';

import { FaTelegramPlane, FaAddressCard } from "react-icons/fa";
import { RiMailSendFill, RiFileCopy2Line, RiMailAddFill } from "react-icons/ri";
import { IoMdCall } from "react-icons/io";
import { IoChatboxEllipses, IoCall, IoMail, IoAlertCircle, IoPersonCircleOutline, IoOpenOutline} from "react-icons/io5";

import { BrowserView, MobileView } from 'react-device-detect';

function ContactsContent() {
  
  const telegramBotId = process.env.REACT_APP_TELEGRAM_BOT_ID; const telegramBotToken = process.env.REACT_APP_TELEGRAM_BOT_TOKEN; const telegramChatId = process.env.REACT_APP_TELEGRAM_CHAT_ID;
  const [openAlertModal, setOpenAlertModal] = useState(false); const [alertModalNum, setAlertModalNum] = useState(false); const [alertModalTg, setAlertModalTg] = useState(false); const [alertModalEmail, setAlertModalEmail] = useState(false); const [alertModalMax, setAlertModalMax] = useState(false); const selectAlertModalNum = () => { setAlertModalNum(true); setAlertModalTg(false); setAlertModalEmail(false); setAlertModalMax(false); }; const selectAlertModalTg = () => { setAlertModalTg(true); setAlertModalNum(false); setAlertModalEmail(false); setAlertModalMax(false); }; const selectAlertModalEmail = () => { setAlertModalEmail(true); setAlertModalNum(false); setAlertModalTg(false); setAlertModalMax(false); }; const selectAlertModalMax = () => { setAlertModalMax(true); setAlertModalNum(false); setAlertModalTg(false); setAlertModalEmail(false); }; const copyNum = (event) => { event.preventDefault(); copy('+79995549980'); selectAlertModalNum(); setOpenAlertModal(true); };  const copyTg = (event) => { event.preventDefault(); copy('@bers_b65'); selectAlertModalTg(); setOpenAlertModal(true); };  const copyEmail = (event) => { event.preventDefault(); copy('bers.b65@yandex.ru'); selectAlertModalEmail(); setOpenAlertModal(true); }; const copyMax = (event) => { event.preventDefault(); copy('https://max.ru/u/f9LHodD0cOKg5lT0UMRRVsm7hZ4liEibo4GvmlV-tzBN9_SF8Bkwoy_CfTk'); selectAlertModalMax(); setOpenAlertModal(true); }; const callNum = (event) => { event.preventDefault(); window.open('tel:+79995549980', '_blank') }; const openTg = (event) => { event.preventDefault(); window.open('https://t.me/bers_b65', '_blank') }; const newEmail = (event) => { event.preventDefault(); window.open('mailto:bers.b65@yandex.ru', '_blank') }; const handleSubmit = (event) => { event.preventDefault(); const text = encodeURIComponent(`${event.target.name.value} ${event.target.message.value}`); const url = `https://api.telegram.org/bot${telegramBotId}:${telegramBotToken}/sendMessage?chat_id=${telegramChatId}&text=${text}`; const xht = new XMLHttpRequest(); xht.open("GET", url); xht.send(); setAlertModalTg(false); setAlertModalNum(false); setAlertModalEmail(false); setAlertModalMax(false); setOpenAlertModal(true); }; const openMax = (event) => { event.preventDefault(); window.open('https://max.ru/u/f9LHodD0cOKg5lT0UMRRVsm7hZ4liEibo4GvmlV-tzBN9_SF8Bkwoy_CfTk', '_blank') };
  
  return (
    <>
      <BrowserView>
        <div className="py-1.5 my-6 bg-neutral-900 rounded-xl">
            <h2 className="sm:text-xl md:text-2xl my-3 text-gray-50 flex flex-row ml-3 justify-center items-center">
                <IoPersonCircleOutline size={28} className="mr-3" />
                Контакты
            </h2>
        </div>
        <div className="flex flex-row gap-4 mb-10">
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-600">
                <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                    <IoChatboxEllipses size={30} className="mr-3" />
                    Форма для обратной связи
                </h3>
                <form onSubmit={handleSubmit} autoComplete="off" className="flex w-full flex-col gap-2">
              <div>
                <input className="w-full bg-neutral-950 rounded-lg placeholder:text-gray-400 text-gray-100 border-0" id="name" name="name" type="text" placeholder="Укажите здесь ваше имя и средство связи (например: Иван, +79123456789)" required />
              </div>
              <div>
              <textarea className="w-full bg-neutral-950 rounded-lg placeholder:text-gray-400 text-gray-100 border-0" id="message" name="message" placeholder="Оставьте в этом поле ваше сообщение для меня" required rows={3} />
              </div>
              <Button className="flex justify-center bg-neutral-600 text-gray-200 border-neutral-400 hover:enabled:bg-neutral-500" type="submit">
                <RiMailSendFill size={18} className="mr-3"/>
                Отправить сообщение
              </Button>
            </form>
            </Card>
            <Card className="bg-neutral-800 w-full h-88 flex flex-col border-b-4 border-r-4 border-neutral-600">
                <h3 className="text-lg text-gray-50 flex flex-row m-3 pb-4 border-b-2 border-gray-300">
                    <FaAddressCard size={30} className="mr-3" />
                    Основные контактные данные
                </h3>
                <div className="flex flex-row items-center">
                    <IoCall size={25} className="mr-3"/>
                    <input className="w-3/6 bg-neutral-900 rounded-l-lg text-gray-200 border-r" disabled type="text" value="Номер телефона:" />
                    <input className="w-3/6 mr-3 text-right bg-neutral-950 rounded-r-lg text-gray-100 border-l" disabled type="text" value="+79995549980" />
                    <Button className="mr-1 bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700"onClick={copyNum}>
                        <RiFileCopy2Line size={18}/>
                    </Button>
                    <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={callNum}>
                        <IoMdCall size={18}/>
                    </Button>
                </div>
                <div className="flex flex-row items-center">
                    <FaTelegramPlane size={25} className="mr-3"/>
                    <input className="w-3/6 bg-neutral-900 rounded-l-lg text-gray-200 border-r" disabled type="text" value="MAX (Макс):" />
                    <input className="w-3/6 mr-3 text-right bg-neutral-950 rounded-r-lg text-gray-100 border-l" disabled type="text" value=" по ссылке 🡪" />
                    <Button className="mr-1 bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyMax}>
                        <RiFileCopy2Line size={18}/>
                    </Button>
                    <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={openMax}>
                        <IoOpenOutline size={18}/>              
                    </Button>
                </div>
                <div className="flex flex-row items-center">
                    <FaTelegramPlane size={25} className="mr-3"/>
                    <input className="w-3/6 bg-neutral-900 rounded-l-lg text-gray-200 border-r" disabled type="text" value="Telegram:" />
                    <input className="w-3/6 mr-3 text-right bg-neutral-950 rounded-r-lg text-gray-100 border-l" disabled type="text" value="@bers_b65" />
                    <Button className="mr-1 bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyTg}>
                        <RiFileCopy2Line size={18}/>
                    </Button>
                    <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={openTg}>
                        <IoOpenOutline size={18}/>              
                    </Button>
                </div>                
                <div className="flex flex-row items-center">
                    <IoMail size={25} className="mr-3"/>
                    <input className="w-3/6 bg-neutral-900 rounded-l-lg text-gray-200 border-r" disabled type="text" value="E-mail:" />
                    <input className="w-3/6 mr-3 text-right bg-neutral-950 rounded-r-lg text-gray-100 border-l" disabled type="text" value="bers.b65@yandex.ru" />
                    <Button className="mr-1 bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyEmail}>
                        <RiFileCopy2Line size={18}/>
                    </Button>
                    <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={newEmail}>
                        <RiMailAddFill size={18}/>
                    </Button>
                </div>
                
            </Card>
        </div>
        <Modal show={openAlertModal} onClose={() => setOpenAlertModal(false)} size="lg">        
            <Modal.Body id="modal-body-area" className="bg-neutral-900 text-gray-100 flex items-center justify-center text-center text-lg">
                <IoAlertCircle size={90} className="mr-10" />
                { alertModalNum ? 'Номер телефона' : alertModalTg ? `Юзернейм в Telegram'e` : alertModalEmail ? 'Адрес электронной почты' : alertModalMax ? 'Ссылка на мой Макс' : (null) } 
                { (alertModalNum || alertModalTg || alertModalEmail || alertModalMax) ? (<><br />скопирован в буфер обмена!</>) : (<> Ваше сообщение <br />отправлено!</>)}        
            </Modal.Body>
            <Modal.Footer className="bg-neutral-800 text-gray-200 border-none flex justify-center">
                <Button onClick={() => setOpenAlertModal(false)} className="px-16 bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                    ОК
                </Button>
            </Modal.Footer>
        </Modal>
      </BrowserView>
          <MobileView>
              <div className="py-1.5 my-6 bg-neutral-900 rounded-xl">
                  <h2 className="sm:text-xl md:text-2xl my-3 text-gray-50 flex flex-row ml-3 justify-center items-center">
                      <IoPersonCircleOutline size={28} className="mr-3" />
                      Контакты
                  </h2>
                  <div className="pt-4 bg-neutral-800">
                      <h3 className="sm:text-base md:text-xl text-gray-50 flex flex-row m-3 pb-4 border-b border-gray-300">
                          <IoChatboxEllipses size={30} className="mr-3 shrink-0" />
                          Форма для обратной связи
                      </h3>
                      <form onSubmit={handleSubmit} autoComplete="off" className="mx-3 flex flex-col gap-3 pb-4">
                        <input className="w-full bg-neutral-950 rounded-lg placeholder:text-gray-400 text-gray-100 border-0" id="mobile-name" name="name" type="text" placeholder="Ваше имя и средство связи" required />
                        <textarea className="w-full bg-neutral-950 rounded-lg placeholder:text-gray-400 text-gray-100 border-0" id="mobile-message" name="message" placeholder="Оставьте сообщение для меня" required rows={4} />
                        <Button className="flex justify-center bg-neutral-600 text-gray-200 border-neutral-400 hover:enabled:bg-neutral-500" type="submit">
                          <RiMailSendFill size={18} className="mr-3"/>
                          Отправить сообщение
                        </Button>
                      </form>
                  </div>
                  <div className="py-2 bg-neutral-800 rounded-b-xl">
                      <h3 className="py-4 sm:text-base md:text-xl m-3 text-gray-50 flex flex-row border-y border-gray-300">
                          <FaAddressCard size={30} className="mr-3 shrink-0" />
                          Основные контактные данные
                      </h3>
                      <div className="mx-3 flex flex-col gap-3 pb-4">
                        <div className="rounded-xl border border-neutral-700 bg-neutral-950 p-3">
                          <div className="mb-3 flex items-center text-gray-200">
                            <IoCall size={24} className="mr-3 shrink-0"/>
                            <span>Номер телефона</span>
                          </div>
                          <div className="mb-3 text-lg font-semibold text-gray-100">+79995549980</div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyNum}>
                              <RiFileCopy2Line size={18} className="mr-2"/>
                              Копировать
                            </Button>
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={callNum}>
                              <IoMdCall size={18} className="mr-2"/>
                              Позвонить
                            </Button>
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-700 bg-neutral-950 p-3">
                          <div className="mb-3 flex items-center text-gray-200">
                            <FaTelegramPlane size={24} className="mr-3 shrink-0"/>
                            <span>MAX (Макс)</span>
                          </div>
                          <div className="mb-3 text-sm font-semibold text-gray-100">Профиль доступен по ссылке</div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyMax}>
                              <RiFileCopy2Line size={18} className="mr-2"/>
                              Копировать
                            </Button>
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={openMax}>
                              <IoOpenOutline size={18} className="mr-2"/>
                              Открыть
                            </Button>
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-700 bg-neutral-950 p-3">
                          <div className="mb-3 flex items-center text-gray-200">
                            <FaTelegramPlane size={24} className="mr-3 shrink-0"/>
                            <span>Telegram</span>
                          </div>
                          <div className="mb-3 text-lg font-semibold text-gray-100">@bers_b65</div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyTg}>
                              <RiFileCopy2Line size={18} className="mr-2"/>
                              Копировать
                            </Button>
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={openTg}>
                              <IoOpenOutline size={18} className="mr-2"/>
                              Открыть
                            </Button>
                          </div>
                        </div>
                        <div className="rounded-xl border border-neutral-700 bg-neutral-950 p-3">
                          <div className="mb-3 flex items-center text-gray-200">
                            <IoMail size={24} className="mr-3 shrink-0"/>
                            <span>E-mail</span>
                          </div>
                          <div className="mb-3 text-lg font-semibold text-gray-100">bers.b65@yandex.ru</div>
                          <div className="grid grid-cols-2 gap-2">
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={copyEmail}>
                              <RiFileCopy2Line size={18} className="mr-2"/>
                              Копировать
                            </Button>
                            <Button className="bg-neutral-600 text-gray-200 border-gray-400 hover:enabled:bg-neutral-700" onClick={newEmail}>
                              <RiMailAddFill size={18} className="mr-2"/>
                              Написать
                            </Button>
                          </div>
                        </div>
                      </div>
                  </div>
              </div>
              <Modal show={openAlertModal} onClose={() => setOpenAlertModal(false)} size="lg">        
                  <Modal.Body className="bg-neutral-900 text-gray-100 flex flex-col items-center justify-center text-center text-base">
                      <IoAlertCircle size={72} className="mb-4" />
                      <div>
                        { alertModalNum ? 'Номер телефона' : alertModalTg ? `Юзернейм в Telegram'e` : alertModalEmail ? 'Адрес электронной почты' : alertModalMax ? 'Ссылка на мой Макс' : (null) } 
                        { (alertModalNum || alertModalTg || alertModalEmail || alertModalMax) ? (<><br />скопирован в буфер обмена!</>) : (<>Ваше сообщение <br />отправлено!</>)}        
                      </div>
                  </Modal.Body>
                  <Modal.Footer className="bg-neutral-800 text-gray-200 border-none flex justify-center">
                      <Button onClick={() => setOpenAlertModal(false)} className="w-full bg-neutral-400 text-gray-900 border border-gray-600 hover:enabled:bg-neutral-300 hover:enabled:text-gray-900 hover:enabled:border-gray-400">
                          ОК
                      </Button>
                  </Modal.Footer>
              </Modal>
          </MobileView>
        </>
    );
  }

  export default ContactsContent;
