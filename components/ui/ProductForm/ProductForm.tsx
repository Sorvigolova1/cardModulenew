"use client"
import { useState } from 'react'
import FormPanel from '../FormPanel/FormPanel'
import PreviewPanel from '../PreviewPanel/PreviewPanel'
import { Button } from "../button"

interface ProductData {
    name: string
    price: string
    category: string
    description: string
    url: string
    inStock: boolean
    isFeatured?: boolean
}

const ProductForm = () => {
    const [product, setProduct] = useState<ProductData>({
        name: '',
        price: '',
        category: '',
        description: '',
        url: '',
        inStock: true,
        isFeatured: false
    })
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [errorDetails, setErrorDetails] = useState<any>(null)
    const [success, setSuccess] = useState('')

    const sendProduct = async (productData: ProductData) => {
        console.log(productData);
        console.log(JSON.stringify(productData));

        if (!productData.name.trim()) {
            setError('Введите название товара')
            return
        }
        if (!productData.price || parseFloat(productData.price) <= 0) {
            setError('Введите корректную цену')
            return
        }

        setIsLoading(true)
        setError('')
        setErrorDetails(null)
        setSuccess('')

        try {
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData)
            })

            const result = await response.json();
            console.log(result);

            if (!response.ok) {
                console.error('Error details:', result)
                setErrorDetails(result.details || result)
                throw new Error(result.error || `Ошибка ${response.status}`)
            }

            if (result.success) {
                console.log('Товар отправлен!', result.data)
                setSuccess('Товар успешно отправлен!')

                setProduct({
                    name: 'Смарт-часы Horizon X',
                    price: '12990',
                    category: 'Электроника',
                    description: 'Водонепроницаемый корпус, AMOLED-дисплей 1.8", до 7 дней работы без подзарядки. Идеально для активного образа жизни.',
                    url: 'https://picsum.photos/id/0/400/200',
                    inStock: true,
                    isFeatured: false
                })
            }
        } catch (error: any) {
            console.error('Ошибка:', error)
            setError(error.message || 'Ошибка при отправке данных')
        } finally {
            setIsLoading(false)
        }
    }

    const handleProductChange = (updatedProduct: ProductData) => {
        setProduct(updatedProduct)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f4f7fc] to-[#eef2f5] p-8">
            <div className="max-w-[1400px] mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-semibold bg-gradient-to-r from-[#1e3c5c] to-[#2b5a7a] bg-clip-text text-transparent">
                        ✨ Создание карточки товара
                    </h1>
                    <p className="text-[#4a627a] mt-2">
                        Заполните поля — карточка обновляется мгновенно. Удобный предпросмотр и интуитивные настройки.
                    </p>
                </div>

                <div className="flex flex-wrap gap-8">
                    <FormPanel
                        product={product}
                        onProductChange={handleProductChange}
                    />
                    <PreviewPanel
                        name={product.name}
                        price={parseFloat(product.price) || 0}
                        category={product.category}
                        description={product.description}
                        url={product.url}
                        inStock={product.inStock}
                        isFeatured={product.isFeatured || false}
                    />
                </div>

                {error && (
                    <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-2xl text-sm border border-red-200">
                        <strong>❌ {error}</strong>
                        {errorDetails && (
                            <pre className="mt-2 text-xs overflow-auto p-2 bg-red-100 rounded-lg">
                                {JSON.stringify(errorDetails, null, 2)}
                            </pre>
                        )}
                    </div>
                )}

                {success && (
                    <div className="mt-4 p-4 bg-green-50 text-green-600 rounded-2xl text-sm border border-green-200">
                        ✅ {success}
                    </div>
                )}

                <div className="mt-6">
                    <Button
                        variant="outline"
                        className="bg-[#1e3c5c] hover:bg-[#0f2c46] text-white border-none rounded-full px-8 py-3 font-semibold transition-all hover:shadow-lg"
                        onClick={() => sendProduct(product)}
                        disabled={isLoading}
                    >
                        {isLoading ? '📤 Отправка...' : '📦 Отправить товар'}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default ProductForm