import { useNavigate } from "react-router-dom";
import { getUser } from "../utils/auth";

function CardEvent({ event }) {
  const navigate = useNavigate();
  const user = getUser();

  const handleBuy = () => {
  if (!user) {
    localStorage.setItem("redirectAfterLogin", `/checkout/${event.id}`);
    alert("Silakan login terlebih dahulu");
    navigate("/login");
  } else {
    navigate(`/checkout/${event.id}`);
  }
};


  return (
    <div className="card">
      <img
        src={event.image}
        alt={event.title}
        className="card-image"
      />

      <h3>{event.title}</h3>
      <p>{event.date}</p>

      <button onClick={handleBuy}>Beli Tiket</button>
    </div>
  );
}

export default CardEvent;
