
function validateCheckout(req, res, next) {
  const { name, email, mobile, price } = req.body;

  if (!name || !email || !mobile || !price) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Invalid email address" });
  }

  const mobileRegex = /^[6-9]\d{9}$/;
  if (!mobileRegex.test(mobile)) {
    return res.status(400).json({ error: "Invalid mobile number" });
  }


  const amount = parseFloat(String(price).replace(/[^0-9.]/g, ""));
  if (isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: "Invalid price" });
  }

  req.validatedAmount = amount;
  next();
}

module.exports = { validateCheckout };