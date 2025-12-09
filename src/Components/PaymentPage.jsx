import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheckCircle, FiAlertCircle } from "react-icons/fi";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const course = location.state?.course || { id: null, title: "Kurs tanlanmadi", price: "0 so'm" };
  const [paymentType, setPaymentType] = useState("one-time");
  const [agree, setAgree] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardError, setCardError] = useState("");
  const [expiryError, setExpiryError] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("currentUser") || "{}");
    if (user?.phone) {
      const num = user.phone.replace("998", "");
      setPhoneNumber(`(${num.slice(0, 2)}) ${num.slice(2, 5)} ${num.slice(5, 7)} ${num.slice(7)}`);
    }
  }, []);

  const cleanPrice = parseInt(course.price.replace(/[^0-9]/g, "")) || 0;
  const months = 12;
  const extraPercent = 0.18;
  const totalWithInstallment = Math.round(cleanPrice * (1 + extraPercent));
  const monthlyPayment = Math.round(totalWithInstallment / months);
  const totalPrice = paymentType === "multiple" ? totalWithInstallment : cleanPrice;

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substr(i, 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const validateCardNumber = (number) => {
    const cleaned = number.replace(/\s/g, "");
    if (cleaned.length !== 16) return "Karta raqami 16 ta raqam bo'lishi kerak";
    if (!/^\d{16}$/.test(cleaned)) return "Faqat raqam bo'lishi kerak";

    let sum = 0;
    let isEven = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);
      if (isEven) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      isEven = !isEven;
    }
    if (sum % 10 !== 0) return "Noto'g'ri karta raqami";
    return "";
  };

  const validateExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length !== 4) return "MM/YY to'liq kiriting";
    const month = parseInt(cleaned.slice(0, 2));
    const year = parseInt("20" + cleaned.slice(2, 4));

    if (month < 1 || month > 12) return "Oy 01–12 oralig'ida bo'lishi kerak";
    const today = new Date();
    const expiryDate = new Date(year, month, 0); 
    if (expiryDate < today) return "Karta muddati o'tgan";
    return "";
  };

  const handleCardChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
    const error = validateCardNumber(formatted);
    setCardError(error);
  };

  const handleExpiryChange = (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    setExpiry(v);
    const error = validateExpiry(v);
    setExpiryError(error);
  };

  const isFormValid =
    cardNumber &&
    expiry.length === 5 &&
    cardHolder.trim().length >= 3 &&
    agree &&
    !cardError &&
    !expiryError;

  const handlePayment = () => {
    if (!isFormValid) return;
    setIsSuccess(true);

    setTimeout(() => {
      const bought = JSON.parse(localStorage.getItem("myCourses") || "[]");
      if (!bought.find((c) => c.id === course.id)) {
        bought.push({
          ...course,
          purchasedAt: new Date().toISOString(),
          paymentType: paymentType === "multiple" ? "Bo'lib to'lash (12 oy)" : "Bir martalik",
        });
        localStorage.setItem("myCourses", JSON.stringify(bought));
      }
      setTimeout(() => navigate(`/my-course/${course.id}`), 2800);
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className=" min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-12">
        <div className=" bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 sm:p-12 max-w-md w-full text-center">
          <FiCheckCircle className="w-24 h-24 sm:w-32 sm:h-32 text-emerald-500 mx-auto mb-6 animate-bounce" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-4">To'lov muvaffaqiyatli!</h2>
          <p className="text-2xl font-bold text-emerald-600">{totalPrice.toLocaleString()} so'm</p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mt-3">{course.title}</p>

          {paymentType === "multiple" ? (
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6 mt-6 border-2 border-purple-200 dark:border-purple-700">
              <p className="text-xl font-bold text-purple-700 dark:text-purple-400">
                Har oy: {monthlyPayment.toLocaleString()} so'm
              </p>
              <p className="text-purple-600 dark:text-purple-400 text-sm">12 oy davomida avtomatik yechiladi</p>
            </div>
          ) : null}

          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 mt-8 border-2 border-emerald-200 dark:border-emerald-700">
            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-400">
              Kartangizdan muvaffaqiyatli yechib olindi
            </p>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-10">"Mening kurslarim"ga o'tilmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-[100px] min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-8 sm:py-12 pt-24">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 mb-6 text-lg font-medium">
          <FiArrowLeft /> Orqaga
        </button>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{course.title}</h2>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-2">{cleanPrice.toLocaleString()} so'm</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setPaymentType("one-time")} className={`py-5 rounded-2xl font-bold transition ${paymentType === "one-time" ? "bg-blue-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}>
                1 martalik
              </button>
              <button onClick={() => setPaymentType("multiple")} className={`py-5 rounded-2xl font-bold transition ${paymentType === "multiple" ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"}`}>
                12 oy bo'lib
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Telefon raqam</label>
              <div className="flex items-center gap-3 border-2 border-gray-300 dark:border-gray-600 rounded-2xl px-5 py-4 bg-gray-50 dark:bg-gray-700">
                <img src="https://flagcdn.com/uz.svg" alt="UZ" className="w-8 h-6" />
                <span className="font-bold text-lg text-gray-900 dark:text-white">+998 {phoneNumber}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Karta raqami</label>
              <input
                type="text"
                value={cardNumber}
                onChange={handleCardChange}
                placeholder="8600 1234 5678 9012"
                maxLength="19"
                className={`w-full border-2 rounded-2xl px-5 py-4 text-lg font-mono bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${cardError ? "border-red-500" : "border-gray-300 dark:border-gray-600 focus:border-blue-500"} outline-none`}
              />
              {cardError && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><FiAlertCircle /> {cardError}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">MM/YY</label>
                <input
                  type="text"
                  value={expiry}
                  onChange={handleExpiryChange}
                  placeholder="12/27"
                  maxLength="5"
                  className={`w-full border-2 rounded-2xl px-5 py-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${expiryError ? "border-red-500" : "border-gray-300 dark:border-gray-600 focus:border-blue-500"} outline-none`}
                />
                {expiryError && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><FiAlertCircle /> {expiryError}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Karta egasi</label>
                <input
                  type="text"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                  placeholder="A. ISMOILOV"
                  className="w-full border-2 border-gray-300 dark:border-gray-600 rounded-2xl px-5 py-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-blue-500 outline-none uppercase"
                />
              </div>
            </div>

            {paymentType === "multiple" && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 text-center border-2 border-purple-200 dark:border-purple-700">
                <p className="text-2xl font-bold text-purple-700 dark:text-purple-400">
                  Har oy: <span className="text-3xl">{monthlyPayment.toLocaleString()}</span> so'm
                </p>
                <p className="text-purple-600 dark:text-purple-400">12 oy davomida avtomatik yechiladi</p>
              </div>
            )}

            <label className="flex items-start gap-4 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="w-6 h-6 text-blue-600 rounded mt-1" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Shartlarga roziman</span>
            </label>

            <button
              onClick={handlePayment}
              disabled={!isFormValid}
              className={`w-full py-6 rounded-2xl font-bold text-xl transition-all ${isFormValid
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:scale-105 shadow-2xl"
                : "bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                }`}
            >
              {totalPrice.toLocaleString()} so'm to'lash
            </button>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-6 sm:p-8 order-first lg:order-last">
            <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center lg:text-left text-gray-900 dark:text-white">Buyurtma xulosasi</h3>
            <div className="space-y-5 text-lg text-gray-700 dark:text-gray-300">
              <div className="flex justify-between"><span>Kurs:</span> <span className="font-bold text-right max-w-[60%] text-gray-900 dark:text-white">{course.title}</span></div>
              <div className="flex justify-between"><span>Narxi:</span> <span>{cleanPrice.toLocaleString()} so'm</span></div>
              {paymentType === "multiple" && (
                <>
                  <div className="flex justify-between text-pink-600"><span>Ustama (18%):</span> <span>+{(cleanPrice * extraPercent).toLocaleString()} so'm</span></div>
                  <div className="flex justify-between font-bold text-purple-700 dark:text-purple-400"><span>Har oy:</span> <span>{monthlyPayment.toLocaleString()} so'm</span></div>
                </>
              )}
              <div className="border-t-4 border-dashed border-gray-300 dark:border-gray-600 pt-6 mt-8">
                <div className="flex justify-between text-3xl font-bold">
                  <span className="text-gray-900 dark:text-white">Jami</span>
                  <span className="text-blue-600">{totalPrice.toLocaleString()} so'm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;