const { v4: uuidv4 } = require("uuid");
const { createOrder, verifyOrder } = require("../services/cashfree.service");

async function handleCreateOrder(req, res) {
  try {
    const { name, email, mobile, course_name, price } = req.body;


    const amount = req.validatedAmount;


    const order_id = `ORDER_${uuidv4().replace(/-/g, "").slice(0, 16).toUpperCase()}`;


    const cfOrder = await createOrder({
      order_id,
      amount,
      name,
      email,
      mobile,
      course_name,
    });

    return res.json({
      order_id: cfOrder.order_id,
      payment_session_id: cfOrder.payment_session_id,
    });
  } catch (err) {
    console.error("Create order error:", err.message);
    return res.status(500).json({ error: err.message });
  }
}

async function handleVerifyPayment(req, res) {
  try {
    const { order_id } = req.query;

    if (!order_id) {
      return res.status(400).json({ error: "order_id is required" });
    }

    const order = await verifyOrder(order_id);

    return res.json({
      order_id: order.order_id,
      status: order.order_status,
      amount: order.order_amount,
    });
  } catch (err) {
    console.error("Verify error:", err.message);
    return res.status(500).json({ error: err.message });
  }
}


function handleWebhook(req, res) {
  console.log("Webhook received:", JSON.stringify(req.body, null, 2));
  res.sendStatus(200); 
}

module.exports = { handleCreateOrder, handleVerifyPayment, handleWebhook };