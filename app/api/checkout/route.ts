import { NextResponse } from 'next/server'
import Stripe from 'stripe'

// Initialize Stripe with the secret key securely from env vars
// Note: STRIPE_SECRET_KEY must be in .env.local
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mockkey', {
  apiVersion: '2023-10-16' as any,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { items } = body

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      // Pour le développement ou si la clé n'est pas encore configurée
      console.warn("⚠️ STRIPE_SECRET_KEY manquant. Checkout simulé retourné.")
      return NextResponse.json({ url: '/simulateur-paiement-mock' })
    }

    // Map your local cart items to Stripe Line Items
    const lineItems = items.map((item: any) => ({
      price_data: {
        currency: 'eur',
        product_data: {
          name: item.title,
          images: item.image ? [item.image] : [],
          description: item.category || undefined,
        },
        // Stripe expects unit amount in cents
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }))

    // Origin is used to redirect back dynamically to wherever the user came from
    const origin = req.headers.get('origin') || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      shipping_address_collection: {
        allowed_countries: ['FR', 'BE', 'CH'], 
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('[STRIPE_CHECKOUT_ERROR]', error)
    return NextResponse.json({ error: 'Internal Error' }, { status: 500 })
  }
}
