import dummyEvents from "../data/dummyEvents";
import CardEvent from "../components/CardEvent";

function HomePage() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Daftar Tiket</h2>

      <div className="card-container">
        {dummyEvents.map((event) => (
          <CardEvent key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;