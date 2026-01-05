import { getUser } from "../utils/auth";

function Dashboard() {
  const user = getUser();
  const tickets =
    JSON.parse(localStorage.getItem("myTickets")) || [];

  const myTickets = tickets.filter(
    ticket => ticket.owner === user.name
  );

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Halo, {user.name}</p>

      <h3>Tiket Saya</h3>

      {myTickets.length === 0 ? (
        <p>Belum ada tiket yang dibeli</p>
      ) : (
        <ul>
          {myTickets.map((ticket, index) => (
            <li key={index}>
              <strong>{ticket.title}</strong><br />
              {ticket.date}<br />
              Rp {ticket.price.toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
