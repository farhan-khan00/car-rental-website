// import all images from assets/images directory
/*import img01 from "../all-images/cars-img/nissan-offer.png";
import img02 from "../all-images/cars-img/offer-toyota.png";
import img03 from "../all-images/cars-img/bmw-offer.png";
import img04 from "../all-images/cars-img/nissan-offer.png";
import img05 from "../all-images/cars-img/offer-toyota.png";
import img06 from "../all-images/cars-img/mercedes-offer.png";
import img07 from "../all-images/cars-img/toyota-offer-2.png";
import img08 from "../all-images/cars-img/mercedes-offer.png";

const carData = [
  {
    id: 1,
    brand: "Tesla",
    rating: 112,
    carName: "Tesla Malibu",
    imgUrl: img01,
    model: "Model 3",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 2,
    brand: "Toyota",
    rating: 102,
    carName: "Toyota Aventador",
    imgUrl: img02,
    model: "Model-2022",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 3,
    brand: "BMW",
    rating: 132,
    carName: "BMW X3",
    imgUrl: img03,
    model: "Model-2022",
    price: 65,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 4,
    brand: "Nissan",
    rating: 102,
    carName: "Nissan Mercielago",
    imgUrl: img04,
    model: "Model-2022",
    price: 70,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 5,
    brand: "Ferrari",
    rating: 94,
    carName: "Ferrari Camry",
    imgUrl: img05,
    model: "Model-2022",
    price: 45,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 6,
    brand: "Mercedes",
    rating: 119,
    carName: "Mercedes Benz XC90",
    imgUrl: img06,
    model: "Model-2022",
    price: 85,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 7,
    brand: "Audi",
    rating: 82,
    carName: "Audi Fiesta",
    imgUrl: img07,
    model: "Model 3",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },

  {
    id: 8,
    brand: "Colorado",
    rating: 52,
    carName: "Rolls Royce Colorado",
    imgUrl: img08,
    model: "Model 3",
    price: 50,
    speed: "20kmpl",
    gps: "GPS Navigation",
    seatType: "Heated seats",
    automatic: "Automatic",
    description:
      " Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam. Dolor labore lorem no accusam sit justo sadipscing labore invidunt voluptua, amet duo et gubergren vero gubergren dolor. At diam.",
  },
];

export default carData;*/

import teslaImg from "../all-images/cars-img/tesla.jpg";
import teslaPreview from "../all-images/cars-img/tesla-removebg-preview.png";
import bmwOffer from "../all-images/cars-img/bmw-offer.png";
import mercOffer from "../all-images/cars-img/mercedes-offer.png";
import nissanOffer from "../all-images/cars-img/nissan-offer.png";
import toyotaOffer from "../all-images/cars-img/offer-toyota.png";
import toyotaOffer2 from "../all-images/cars-img/toyota-offer-2.png";

const carData = [
  {
    id: "1",
    brand: "Tesla",
    model: "Model S",
    carName: "Tesla Model S",
    imgUrl: teslaImg,
    previewUrl: teslaPreview,
    type: "electric",
    group: "premium",
    pricePerDay: 120,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    mileage: "450km / charge",
    description:
      "Experience the future of mobility with the Tesla Model S. Silent, powerful, and packed with technology.",
  },
  {
    id: "2",
    brand: "BMW",
    model: "3 Series",
    carName: "BMW 3 Series",
    imgUrl: bmwOffer,
    previewUrl: bmwOffer,
    type: "sedan",
    group: "premium",
    pricePerDay: 90,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "13km / L",
    description:
      "A perfect blend of comfort and sportiness. Ideal for business trips and weekend getaways.",
  },
  {
    id: "3",
    brand: "Mercedes",
    model: "C-Class",
    carName: "Mercedes C-Class",
    imgUrl: mercOffer,
    previewUrl: mercOffer,
    type: "sedan",
    group: "premium",
    pricePerDay: 100,
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    mileage: "15km / L",
    description:
      "Luxury and elegance for special occasions or VIP guests. Travel in style and comfort.",
  },
  {
    id: "4",
    brand: "Nissan",
    model: "Altima",
    carName: "Nissan Altima",
    imgUrl: nissanOffer,
    previewUrl: nissanOffer,
    type: "sedan",
    group: "standard",
    pricePerDay: 60,
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "16km / L",
    description:
      "Reliable and efficient sedan, perfect for city rides and daily errands.",
  },
  {
    id: "5",
    brand: "Toyota",
    model: "Corolla",
    carName: "Toyota Corolla",
    imgUrl: toyotaOffer,
    previewUrl: toyotaOffer,
    type: "sedan",
    group: "budget",
    pricePerDay: 50,
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    mileage: "18km / L",
    description:
      "Budget-friendly and fuel-efficient. A great choice for long drives on a tight budget.",
  },
  {
    id: "6",
    brand: "Toyota",
    model: "Fortuner",
    carName: "Toyota Fortuner",
    imgUrl: toyotaOffer2,
    previewUrl: toyotaOffer2,
    type: "suv",
    group: "premium",
    pricePerDay: 110,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    mileage: "12km / L",
    description:
      "Spacious SUV for family trips and off-road adventures with powerful performance.",
  },
];

export default carData;

