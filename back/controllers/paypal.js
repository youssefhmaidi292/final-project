const getAccessToken=require('../middlewear/Paypal')

async function createpaypal(req, res) {
  try {
    const token = await _getAccessToken();
    const { amount } = req.body;
    const { data } = await axios({
      url: process.env.PAYPAL_BASEURL`+/v2/checkout/orders`,
      method: 'POST',
       Authorization: token,
      data: {
        intent: 'CAPTURE',
        purchase_units: [{ amount: { currency_code: 'TND', value: amount } }]
      }
    });
    res.json({ status: 'success', id: data.id });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
}


async function capturepaypal(req, res) {
  try {
    const token = await getAccessToken();
    const { orderId } = req.params;
    const { data } = await axios({
      url: `${process.env.PAYPAL_BASEURL}/v2/checkout/orders/${orderId}/capture`,
      method: 'POST',
      Authorization:  token
    });
    res.json({ status: 'success', data });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
}

module.exports = { createpaypal, capturepaypal };  