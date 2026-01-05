import { useParams, useNavigate } from "react-router-dom";
import dummyEvents from "../data/dummyEvents";
import { getUser } from "../utils/auth";

function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getUser();

  const event = dummyEvents.find((e) => e.id === id);

  const handlePay = () => {
    const myTickets =
      JSON.parse(localStorage.getItem("myTickets")) || [];

    myTickets.push({
      ...event,
      owner: user.name,
    });

    localStorage.setItem("myTickets", JSON.stringify(myTickets));

    alert("Pembayaran berhasil!");
    navigate("/dashboard");
  };

  return (
    <div className="checkout-wrapper">
      <div className="checkout-card">
        <img
          src={event.image}
          alt={event.title}
          className="checkout-image"
        />

        <h2>{event.title}</h2>
        <p>{event.date}</p>
        <p className="checkout-price">
          Rp {event.price.toLocaleString()}
        </p>

        <button onClick={handlePay} className="checkout-btn">
          Bayar Sekarang
        </button>
      </div>
    </div>
  );
}

export default Checkout;
