import { useParams, useNavigate } from "react-router-dom";
import dummyEvents from "../data/dummyEvents";

function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = dummyEvents.find((e) => e.id === Number(id));
  if (!event) return <p>Event tidak ditemukan</p>;

  const handleBuy = () => {
    navigate("/login");
  };

  return (
    <div>
      <h2>{event.title}</h2>
      <p>{event.date}</p>
      <p>{event.price}</p>
      <p>{event.description}</p>

      <button onClick={handleBuy}>
        Beli Sekarang
      </button>
    </div>
  );
}

export default EventDetailPage;
