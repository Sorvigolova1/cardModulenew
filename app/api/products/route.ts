import { NextRequest, NextResponse } from 'next/server'
type ProductData =  {
    name: string
    price: string
    category: string
    description: string
    url: string
    inStock: boolean
}
export async function POST(request: NextRequest) {
    const token = process.env.TABLECRM_TOKEN
    const body: ProductData = await request.json();
    console.log(body);
    const testData = [{
        name: body.name,
        type: "product",
        description_short: body.description,
        description_long: body.description,
        code: "ART-" + Date.now(),
        unit: 116,
        category: 2477,
        cashback_type: "lcard_cashback",

        seo_title: `${body.name} | Купить ${body.category.toLowerCase()} по лучшей цене в Казани`,

        seo_description: `✅ ${body.name} - ${body.category} высокого качества. ✔️ Доступные цены, быстрая доставка по Казани и России. ⭐ Гарантия качества. Заказывайте прямо сейчас!`,

        seo_keywords: [
            body.category,
            body.name,
            `купить ${body.name.toLowerCase()}`,
            `${body.category.toLowerCase()} цена`,
            `${body.category.toLowerCase()} казань`,
            `${body.name.toLowerCase()} отзывы`,
            `${body.name.toLowerCase()} доставка`,
            `купить ${body.category.toLowerCase()} недорого`,
            `оригинальный ${body.name.toLowerCase()}`,
            `${body.category.toLowerCase()} с гарантией`,
            `лучшая цена на ${body.name.toLowerCase()}`,
            `${body.name.toLowerCase()} в наличии`
        ],

        seo_og_title: `${body.name} - ${body.category}`,
        seo_og_description: `Закажите ${body.name} по выгодной цене. ${body.category} с доставкой по Казани и всей России.`,
        seo_og_image: body.url || "/default-product.jpg",

        seo_twitter_title: `${body.name} - лучшая цена!`,
        seo_twitter_description: `🔥 ${body.name} в наличии! Быстрая доставка, гарантия качества.`,

        seo_robots: "index, follow",
        seo_canonical: `/product/${body.name.toLowerCase().replace(/\s+/g, '-')}`,

        schema_markup: {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": body.name,
            "description": body.description,
            "sku": "ART-" + Date.now(),
            "category": body.category,
            "brand": {
                "@type": "Brand",
                "name": body.category
            },
            "offers": {
                "@type": "Offer",
                "price": body.price || 500,
                "priceCurrency": "RUB",
                "availability": body.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                "priceValidUntil": new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                "shippingDetails": {
                    "@type": "OfferShippingDetails",
                    "shippingRate": {
                        "@type": "MonetaryAmount",
                        "value": 0,
                        "currency": "RUB"
                    },
                    "deliveryTime": {
                        "@type": "ShippingDeliveryTime",
                        "handlingTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 1,
                            "maxValue": 2,
                            "unitCode": "DAY"
                        },
                        "transitTime": {
                            "@type": "QuantitativeValue",
                            "minValue": 1,
                            "maxValue": 3,
                            "unitCode": "DAY"
                        }
                    }
                }
            },
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": 4.5,
                "reviewCount": 127,
                "bestRating": 5,
                "worstRating": 1
            },
            "review": [
                {
                    "@type": "Review",
                    "reviewRating": {
                        "@type": "Rating",
                        "ratingValue": 5,
                        "bestRating": 5
                    },
                    "author": {
                        "@type": "Person",
                        "name": "Алексей С."
                    },
                    "reviewBody": "Отличный товар, соответствует описанию. Быстрая доставка!"
                }
            ]
        },

        alternative_names: [
            `${body.name} купить`,
            `${body.name} цена`,
            `${body.name} отзывы`,
            `${body.name} характеристики`,
            `${body.name} фото`
        ],

        sitemap_priority: 0.8,
        sitemap_changefreq: "weekly",

        global_category_id: 127,
        marketplace_price: 500,
        chatting_percent: 4,
        address: "улица Зайцева 8, Ново-Татарская слобода, Казань, TT, Россия, 420108",
        latitude: 55.7711953,
        longitude: 49.10211794999999
    }]

    const response = await fetch(
        `https://app.tablecrm.com/api/v1/nomenclature/?token=${token}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(testData)
        }
    )

    const data = await response.json()

    return NextResponse.json({
        status: response.status,
        data
    })
}