import Image from "next/image";
import { FC } from 'react';

interface ComponentProps {
    name: string,
    price: number,
    category: string,
    description: string,
    url: string,
    inStock: boolean,
    isFeatured?: boolean;
}

const PreviewPanel: FC<ComponentProps> = ({ name, price, category, description, url, inStock, isFeatured }) => {

    return (
        <div className="flex-1 min-w-[320px] bg-white rounded-[36px] shadow-xl p-7 border border-[#e9edf2]">
            <div className="mb-5">
                <div className="flex items-center gap-2 border-l-4 border-blue-500 pl-4">
                    <span className="text-xl">👁️</span>
                    <span className="text-xl font-semibold text-[#0f2f4f]">Предпросмотр карточки</span>
                </div>
            </div>

            <div className="bg-white rounded-[28px] overflow-hidden shadow-lg border border-[#eef2f8]">
                <div className="bg-[#f8fafc] min-h-[200px] flex items-center justify-center border-b border-[#edf2f7]">
                    {url ? (
                        <img
                            src={url}
                            alt={name}
                            className="w-full h-[200px] object-cover"
                          
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center gap-2 text-[#8ba0b5] text-sm p-8 text-center">
                            <span className="text-4xl opacity-50">📸</span>
                            <span>Нет изображения</span>
                            <span className="text-xs">добавьте URL</span>
                        </div>
                    )}
                </div>

                <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-block bg-[#eef2ff] px-3 py-1 rounded-full text-xs font-semibold text-blue-600">
                            {category}
                        </span>
                        {inStock ? (
                            <span className="inline-flex items-center gap-1 bg-[#e6f7ec] text-[#2e7d32] px-3 py-1 rounded-full text-xs font-semibold">
                                ✅ В наличии
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 bg-[#ffe6e5] text-[#c62828] px-3 py-1 rounded-full text-xs font-semibold">
                                ❌ Нет в наличии
                            </span>
                        )}
                        {isFeatured && (
                            <span className="inline-block bg-[#ffd966] text-[#7a5900] px-3 py-1 rounded-full text-xs font-bold">
                                ⭐ Хит продаж
                            </span>
                        )}
                    </div>

                    <h2 className="text-2xl font-bold leading-tight text-[#0b2b44] mb-2">
                        {name || 'Без названия'}
                    </h2>

                    <div className="text-3xl font-extrabold text-[#1e5a7d] my-3">
                        {price.toLocaleString('ru-RU')} ₽
                    </div>

                    <p className="text-[#2d4a6e] leading-relaxed my-3 text-sm">
                        {description || 'Краткое описание отсутствует. Добавьте детали товара.'}
                    </p>

                    <hr className="my-4 border-[#e2edf7]" />

                    <div className="flex justify-between items-center mt-2">
                        <button className="bg-[#1e3c5c] hover:bg-[#0f2c46] border-none rounded-full px-5 py-2 text-white font-medium text-sm transition-all cursor-default">
                            В корзину
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-4 text-center text-xs text-[#6b85a0]">
                🔍 Как будет выглядеть товар для покупателя
            </div>
        </div>
    )
}

export default PreviewPanel