import konserImg from "../assets/images/konser.jpg";
import jazzImg from "../assets/images/jazz.jpeg";
import dangdutImg from "../assets/images/Dangdut.jpg";

const dummyEvents = [
  {
    id: "1",
    title: "Konser Musik Hindia",
    date: "20 Januari 2026",
    price: 150000,
    image: konserImg,
    description: "Menghadirkan lagu lagu yang ngehits dari band Hindia"
  },
  {
    id: "2",
    title: "Festival Jazz",
    date: "5 Februari 2026",
    price: 250000,
    image: jazzImg,
    description: "Festival jazz nasional."
  },
  {
    id: "3",
    title: "Dangdut",
    date: "10 Maret 2026",
    price: 100000,
    image: dangdutImg,
    description: "Menghadirkan lagu dangdut cirebonan"
  }
];

export default dummyEvents;
