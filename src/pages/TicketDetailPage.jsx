import { useParams } from "react-router-dom";
import dummyTickets from "../data/dummyTickets";

function TicketDetailPage() {
  const { id } = useParams();

  const ticket = dummyTickets.find(
    (item) => item.id === Number(id)
  );

  if (!ticket) {
    return <p>Tiket tidak ditemukan</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{ticket.title}</h1>
      <p>Tanggal: {ticket.date}</p>
      <p>Harga: {ticket.price}</p>

      <button>Beli Sekarang</button>
    </div>
  );
}

export default TicketDetailPage;
