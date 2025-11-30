export default function AboutPage() {
    return (
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
                О сайте
            </h2>

            <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                    Сайт является <span className="font-semibold">админ-панелью</span> для управления автобазой и транспортными перевозками.
                </p>

                <p className="text-lg leading-relaxed">
                    Мы - <span className="font-semibold">независимая команда разработчиков</span>  из одного разработчика!
                </p>

                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-blue-800">
                        Если у вас есть предложения по улучшению - мы всегда открыты для сотрудничества!
                    </p>
                </div>
            </div>
        </div>
    );
  }