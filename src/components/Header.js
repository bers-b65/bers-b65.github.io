import photo from "../assets/images/photo1.png";

function Header() {
    return (
        <div className="sm:block sm:my-6 md:mt-12 md:flex justify-center items-center gap-16">
            <img src={photo} width="250" height="250" className="sm:ml-10" />
            <div className="">
                <h1 className="sm:text-2xl sm:mt-8 md:text-4xl text-white text-center align-middle">
                    Персональное портфолио
                    <br />
                    Бориса Селезнева
                </h1>
                <h3 className="sm:text-xs sm:mt-6 md:mt-16 md:text-xl text-center align-middle text-gray-300">
                    Веб-разработчик | Аналитик данных | Контент-менеджер
                </h3>
            </div>
        </div>
    );
}

export default Header;