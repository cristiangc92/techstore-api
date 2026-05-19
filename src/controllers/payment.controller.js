import { MercadoPagoConfig, Preference } from "mercadopago"

const client = new MercadoPagoConfig({
    accessToken: process.env.MP_ACCESS_TOKEN
})

export const createPreference = async (req, res) => {
    const { items } = req.body

    if (!items || items.length === 0) {
        return res.status(400).json({ error: "No hay items en el carrito" })
    }

    try {
        const preference = new Preference(client)

        const response = await preference.create({
            body: {
                items: items.map((item) => ({
                    title: item.title,
                    quantity: item.quantity,
                    unit_price: item.price,
                    currency_id: "ARS"
                })),
                // back_urls: {
                //     success: `${process.env.FRONTEND_URL}/success`,
                //     failure: `${process.env.FRONTEND_URL}/failure`,
                //     pending: `${process.env.FRONTEND_URL}/pending`
                // },
                // auto_return: "approved"
                back_urls: {
                    success: "https://www.google.com",
                    failure: "https://www.google.com",
                    pending: "https://www.google.com"
                }
            }
        })

        res.json({ preferenceId: response.id, initPoint: response.init_point })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Error al crear la preferencia de pago" })
    }
}