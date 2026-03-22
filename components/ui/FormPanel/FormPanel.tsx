import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
    NativeSelect,
    NativeSelectOption,
} from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Button } from "@/components/ui/button"

const categories = [
    "Электроника",
    "Одежда",
    "Дом и уют",
    "Спорт",
    "Косметика"
]

interface FormPanelProps {
    product: {
        name: string
        price: string
        category: string
        description: string
        url: string
        inStock: boolean
        isFeatured?: boolean
    }
    onProductChange: (product: any) => void
}

const FormPanel = ({ product, onProductChange }: FormPanelProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target
        const checked = (e.target as HTMLInputElement).checked

        onProductChange({
            ...product,
            [name]: type === 'checkbox' ? checked : value
        })
    }

    const handleReset = () => {
        onProductChange({
            name: 'Смарт-часы Horizon X',
            price: '12990',
            category: 'Электроника',
            description: 'Водонепроницаемый корпус, AMOLED-дисплей 1.8", до 7 дней работы без подзарядки. Идеально для активного образа жизни.',
            url: 'https://picsum.photos/id/0/400/200',
            inStock: true,
            isFeatured: false
        })
    }

    return (
        <div className="flex-[1.2_1_0] min-w-[280px] bg-white/75 backdrop-blur-sm rounded-[32px] p-7 shadow-md border border-white/60">
            <form autoComplete="off">
                <div className="mb-6">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-[#2c4b6e] mb-2 block flex items-center gap-2">
                        <span>📦</span> Название товара
                    </Label>
                    <Input
                        name="name"
                        placeholder="Например: Смарт-часы Ultra"
                        value={product.name}
                        onChange={handleChange}
                        className="rounded-[20px] border-[#e2e8f0] py-3 px-5 focus:border-[#3b82f6] focus:ring-2 focus:ring-blue-500/20"
                    />
                </div>

                <div className="flex gap-4 mb-6 flex-wrap">
                    <div className="flex-1 min-w-[120px]">
                        <Label className="text-xs font-semibold uppercase tracking-wider text-[#2c4b6e] mb-2 block">
                            💰 Цена (₽)
                        </Label>
                        <Input
                            name="price"
                            type="number"
                            placeholder="0"
                            value={product.price}
                            onChange={handleChange}
                            className="rounded-[20px] border-[#e2e8f0] py-3 px-5 focus:border-[#3b82f6]"
                        />
                    </div>

                    <div className="flex-1 min-w-[120px]">
                        <Label className="text-xs font-semibold uppercase tracking-wider text-[#2c4b6e] mb-2 block">
                            🏷️ Категория
                        </Label>
                        <NativeSelect
                            name="category"
                            className="w-full rounded-[20px] border-[#e2e8f0] py-3 px-5 bg-white"
                            value={product.category}
                            onChange={handleChange}
                        >
                            {categories.map((el) => (
                                <NativeSelectOption key={el} value={el}>
                                    {el}
                                </NativeSelectOption>
                            ))}
                        </NativeSelect>
                    </div>
                </div>

                <div className="mb-6">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-[#2c4b6e] mb-2 block">
                        📝 Описание товара
                    </Label>
                    <Textarea
                        name="description"
                        placeholder="Краткое описание: особенности, преимущества..."
                        className="w-full min-h-[100px] rounded-[20px] border-[#e2e8f0] py-3 px-5 resize-y focus:border-[#3b82f6]"
                        value={product.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-6">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-[#2c4b6e] mb-2 block">
                        🖼️ URL изображения (ссылка)
                    </Label>
                    <Input
                        name="url"
                        placeholder="https://example.com/image.jpg"
                        value={product.url}
                        onChange={handleChange}
                        className="rounded-[20px] border-[#e2e8f0] py-3 px-5 focus:border-[#3b82f6]"
                    />
                </div>

                <div className="flex flex-wrap gap-6 mb-6">
                    <FieldGroup>
                        <Field orientation="horizontal" className="gap-2">
                            <Checkbox
                                id="inStock"
                                name="inStock"
                                checked={product.inStock}
                                onCheckedChange={(checked) =>
                                    onProductChange({
                                        ...product,
                                        inStock: checked
                                    })
                                }
                            />
                            <FieldLabel htmlFor="inStock" className="font-medium text-[#2c3e4e]">
                                ✔️ Есть в наличии
                            </FieldLabel>
                        </Field>
                    </FieldGroup>

                    <FieldGroup>
                        <Field orientation="horizontal" className="gap-2">
                            <Checkbox
                                id="isFeatured"
                                name="isFeatured"
                                checked={product.isFeatured || false}
                                onCheckedChange={(checked) =>
                                    onProductChange({
                                        ...product,
                                        isFeatured: checked
                                    })
                                }
                            />
                            <FieldLabel htmlFor="isFeatured" className="font-medium text-[#2c3e4e]">
                                🌟 Рекомендуемый / Хит
                            </FieldLabel>
                        </Field>
                    </FieldGroup>
                </div>

                <div className="flex gap-4 mt-4 flex-wrap">
                    <Button
                        type="button"
                        className="flex-1 bg-[#1e3c5c] hover:bg-[#0f2c46] text-white rounded-full py-3 font-semibold transition-all hover:shadow-lg"
                        onClick={() => onProductChange({ ...product })}
                    >
                        🔄 Обновить карточку
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        className="flex-1 bg-[#f1f5f9] hover:bg-[#e6edf4] border-[#cbd5e1] rounded-full py-3 font-medium text-[#2c3e50]"
                        onClick={handleReset}
                    >
                        🗑️ Сбросить форму
                    </Button>
                </div>
            </form>

            <div className="mt-6 text-center text-xs text-[#6b85a0]">
                💡 Все изменения отображаются в реальном времени
            </div>
        </div>
    )
}

export default FormPanel