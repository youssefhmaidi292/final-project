const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

async function Paymentstripe(req, res) {
  try {
    const { amount, currency = "usd" } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({ amount, currency });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = Paymentstripe;