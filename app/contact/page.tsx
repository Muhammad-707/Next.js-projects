export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-900">Контакты</h1>
      <p className="mt-6 text-lg text-slate-600">
        Свяжитесь с нами любым удобным способом. Мы всегда рады помочь!
      </p>

      <img
        src="/images/contact.jpg"
        alt="Дубай"
        className="mt-8 w-full h-64 object-cover rounded-2xl shadow"
      />

      <div className="mt-8 flex flex-col gap-4">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-sm text-slate-500">Телефон</p>
          <p className="text-xl font-semibold text-blue-700">+971 50 123 45 67</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-sm text-slate-500">Email</p>
          <p className="text-xl font-semibold text-blue-700">info@dubaiestate.ae</p>
        </div>
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-sm text-slate-500">Адрес</p>
          <p className="text-xl font-semibold text-blue-700">
            Downtown Dubai, ОАЭ
          </p>
        </div>
      </div>

      <form className="mt-10 bg-white p-8 rounded-2xl shadow flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-blue-900">Оставить заявку</h2>

        <div>
          <label className="text-sm text-slate-500">Ваше имя</label>
          <input
            type="text"
            placeholder="Например, Иван"
            className="mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div>
          <label className="text-sm text-slate-500">Телефон</label>
          <input
            type="tel"
            placeholder="+971 50 000 00 00"
            className="mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div>
          <label className="text-sm text-slate-500">Сообщение</label>
          <textarea
            rows={4}
            placeholder="Какой дом вы ищете?"
            className="mt-1 w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-600"
          ></textarea>
        </div>

        <button
          type="button"
          className="mt-2 bg-blue-600 text-white text-lg font-semibold py-3 rounded-full hover:bg-blue-700 transition"
        >
          Отправить заявку
        </button>
      </form>
    </div>
  );
}
