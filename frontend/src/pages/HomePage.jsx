export default function HomePage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col p-4">
            <div className="max-w-2xl mx-auto text-center bg-white p-8 rounded-xl shadow-md">
                <h2 className="text-2xl font-semibold text-gray-600 mb-2">
                    Добро пожаловать в систему управления
                </h2>
                <h1 className="text-4xl font-bold mb-6">
                    Автобаза!
                </h1>
                <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-blue-800 font-medium">
                    Используйте панель навигации для работы с системой                    </p>
                </div>
            </div>
        </div>
    );
  }