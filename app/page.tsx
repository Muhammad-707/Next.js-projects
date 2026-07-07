import Link from "next/link";
import { KeyIcon, DiamondIcon, ShieldIcon, GlobeIcon } from "./icons";

export default function Home() {
  return (
    <div>
      <section
        className="relative flex items-center justify-center text-center px-6 min-h-[90vh] bg-cover bg-center"
        style={{ backgroundImage: "url(/images/hero.jpg)" }}
      >
        <div className="absolute inset-0 bg-blue-950/60"></div>
        <div className="relative">
          <h1 className="text-5xl font-bold text-white">
            Ваш новый дом в Дубае
          </h1>
          <p className="mt-6 text-xl text-blue-100">
            Мы помогаем купить квартиры и виллы в самом красивом городе мира
          </p>
          <Link
            href="/contact"
            className="inline-block mt-8 px-8 py-3 bg-blue-600 text-white text-lg rounded-full hover:bg-blue-700"
          >
            Связаться с нами
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-900">
          Наши предложения
        </h2>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 bg-white rounded-2xl shadow overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <img
              src="/images/offer1.jpg"
              alt="Квартира в центре"
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-700">
                Квартиры в центре
              </h3>
              <p className="mt-3 text-slate-600">
                Современные квартиры рядом с Бурдж-Халифа и Дубай Молл.
              </p>
            </div>
          </div>
          <div className="flex-1 bg-white rounded-2xl shadow overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <img
              src="/images/offer2.jpg"
              alt="Вилла у моря"
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-700">
                Виллы у моря
              </h3>
              <p className="mt-3 text-slate-600">
                Роскошные виллы с собственным пляжем на Palm Jumeirah.
              </p>
            </div>
          </div>
          <div className="flex-1 bg-white rounded-2xl shadow overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-xl">
            <img
              src="/images/offer3.jpg"
              alt="Инвестиции в дома"
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-blue-700">Инвестиции</h3>
              <p className="mt-3 text-slate-600">
                Помогаем выгодно вложить деньги в недвижимость Дубая.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Почему выбирают нас
          </h2>
          <div className="flex flex-col md:flex-row gap-8 text-center">
            <div className="flex-1 text-blue-200">
              <KeyIcon />
              <h3 className="mt-3 text-xl font-semibold text-white">
                Ключи под руку
              </h3>
              <p className="mt-2">Поможем на всех этапах сделки.</p>
            </div>
            <div className="flex-1 text-blue-200">
              <DiamondIcon />
              <h3 className="mt-3 text-xl font-semibold text-white">
                Лучшие объекты
              </h3>
              <p className="mt-2">Только проверенная недвижимость.</p>
            </div>
            <div className="flex-1 text-blue-200">
              <ShieldIcon />
              <h3 className="mt-3 text-xl font-semibold text-white">Честность</h3>
              <p className="mt-2">Никаких скрытых платежей.</p>
            </div>
            <div className="flex-1 text-blue-200">
              <GlobeIcon />
              <h3 className="mt-3 text-xl font-semibold text-white">
                Со всего мира
              </h3>
              <p className="mt-2">Клиенты из разных стран.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-900">
          Галерея наших домов
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <img
            src="/images/gallery1.jpg"
            alt="Дом 1"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
          <img
            src="/images/gallery2.jpg"
            alt="Дом 2"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
          <img
            src="/images/gallery3.jpg"
            alt="Дом 3"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
          <img
            src="/images/gallery4.jpg"
            alt="Дом 4"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
          <img
            src="/images/gallery5.jpg"
            alt="Дом 5"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
          <img
            src="/images/gallery6.jpg"
            alt="Дом 6"
            className="h-56 w-full object-cover rounded-2xl shadow transition duration-300 hover:scale-105 hover:shadow-xl"
          />
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-6 text-center">
          <div className="flex-1">
            <p className="text-5xl font-bold text-blue-700">10+</p>
            <p className="mt-2 text-slate-600">лет на рынке</p>
          </div>
          <div className="flex-1">
            <p className="text-5xl font-bold text-blue-700">500+</p>
            <p className="mt-2 text-slate-600">довольных клиентов</p>
          </div>
          <div className="flex-1">
            <p className="text-5xl font-bold text-blue-700">300+</p>
            <p className="mt-2 text-slate-600">проданных домов</p>
          </div>
        </div>
      </section>

      <section className="text-center px-6 py-20 bg-blue-600 text-white">
        <h2 className="text-3xl font-bold">Готовы найти дом мечты?</h2>
        <p className="mt-4 text-lg text-blue-100">
          Напишите нам, и мы подберём для вас лучший вариант в Дубае.
        </p>
        <Link
          href="/contact"
          className="inline-block mt-8 px-8 py-3 bg-white text-blue-700 text-lg font-semibold rounded-full hover:bg-blue-100"
        >
          Оставить заявку
        </Link>
      </section>
    </div>
  );
}
