export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-blue-900">О нашей компании</h1>

      <img
        src="/images/about.jpg"
        alt="Дубай"
        className="mt-6 w-full h-72 object-cover rounded-2xl shadow"
      />

      <p className="mt-8 text-lg text-slate-600">
        Dubai Homes — это агентство недвижимости в Дубае. Мы работаем на рынке
        уже много лет и знаем этот город как свои пять пальцев.
      </p>

      <p className="mt-4 text-lg text-slate-600">
        Наша команда помогает клиентам со всего мира найти дом мечты. Мы ценим
        честность, качество и хорошее отношение к каждому человеку.
      </p>

      <div className="flex flex-col md:flex-row gap-6 mt-12">
        <div className="flex-1 bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-blue-700">10+</p>
          <p className="mt-2 text-slate-600">лет на рынке</p>
        </div>
        <div className="flex-1 bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-blue-700">500+</p>
          <p className="mt-2 text-slate-600">довольных клиентов</p>
        </div>
        <div className="flex-1 bg-white p-6 rounded-2xl shadow text-center">
          <p className="text-4xl font-bold text-blue-700">300+</p>
          <p className="mt-2 text-slate-600">проданных домов</p>
        </div>
      </div>
    </div>
  );
}
