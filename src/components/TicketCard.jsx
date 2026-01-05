import { Link } from "react-router-dom";

function TicketCard({ ticket }) {
  return (
    <div className="ticket-card">
      <h3>{ticket.title}</h3>
      <p>{ticket.date}</p>
      <p className="price">{ticket.price}</p>

      <Link to={`/ticket/${ticket.id}`} className="btn-buy">
        Beli Tiket
      </Link>
    </div>
  );
}

export default TicketCard;
