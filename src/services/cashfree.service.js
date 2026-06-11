// Cashfree API-ஓட base URL — env-ஐ பொருத்து மாறும்
const CF_BASE_URL =
  process.env.CASHFREE_ENV === "production"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";

const CF_API_VERSION = "2023-08-01";

/**

 * @param {string} method  
 * @param {string} path   
 * @param {object} body    
 */
async function cashfreeRequest(method, path, body = null) {
  const options = {
    method,
    headers: {
      "x-client-id": process.env.CASHFREE_APP_ID,
      "x-client-secret": process.env.CASHFREE_SECRET_KEY,
      "x-api-version": CF_API_VERSION,
      "Content-Type": "application/json",
    },
  };


  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${CF_BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(`Cashfree error (${res.status}): ${data?.message}`);
  }

  return data;
}

async function createOrder({ order_id, amount, name, email, mobile, course_name }) {
  return cashfreeRequest("POST", "/orders", {
    order_id,
    order_amount: amount,
    order_currency: "INR",
    order_note: `Course: ${course_name}`,
    customer_details: {
      customer_id: `CUST_${mobile}`,  // unique per customer
      customer_name: name,
      customer_email: email,
      customer_phone: mobile,
    },
    order_meta: {
      return_url: `${process.env.FRONTEND_URL}/payment-status?order_id={order_id}`,
      notify_url: `${process.env.BACKEND_URL}/api/payment/webhook`,
    },
  });
}

async function verifyOrder(order_id) {
  return cashfreeRequest("GET", `/orders/${order_id}`);
}

module.exports = { createOrder, verifyOrder };