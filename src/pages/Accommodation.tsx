import { Button } from "@/components/ui/button";
import hotelRoomImage from "@/assets/hotel-room.webp";
import hotelRoomImageMedium from "@/assets/hotel-room-medium.webp";
import hotelRoomImageSmall from "@/assets/hotel-room-small.webp";
import lakeSideHotelImage from "@/assets/lake-side-hotel.webp";
import lakeSideHotelImageMedium from "@/assets/lake-side-hotel-medium.webp";
import lakeSideHotelImageSmall from "@/assets/lake-side-hotel-small.webp";

const hotels = [
  {
    name: "Shahdag Hotel & Spa",
    image: hotelRoomImage,
    imageMedium: hotelRoomImageMedium,
    imageSmall: hotelRoomImageSmall,
  },
  {
    name: "Lake Side Hotel",
    image: lakeSideHotelImage,
    imageMedium: lakeSideHotelImageMedium,
    imageSmall: lakeSideHotelImageSmall,
  },
];

// Rates are the same for both hotels
const rates = [
  { room: "single", fullBoard: "€217", halfBoard: "€195" },
  { room: "double", fullBoard: "€264", halfBoard: "€220" },
  { room: "triple", fullBoard: "€347", halfBoard: "€281" },
];

const notes =
  "Rates per room, per night, at either hotel. Prices are quoted in EUR. Payments should be made in Azerbaijani Manat (AZN), calculated at the official exchange rate of the Central Bank of Azerbaijan on the date of payment.\nTax: Rates include 18% VAT\nCancellation Policy: Reservations are non-refundable after 15th February. Any changes or cancellations must be made before this date.";

const Accommodation = () => {
  return (
    <section
      id="accommodation"
      className="py-16 px-4 bg-background scroll-mt-20"
    >
      <div className="container mx-auto px-0 md:px-8 max-w-5xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Accommodation
        </h1>

        <div className="bg-card rounded-2xl shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-1">
            {hotels.map((hotel) => (
              <div key={hotel.name} className="relative">
                <img
                  srcSet={`${hotel.imageSmall} 800w, ${hotel.imageMedium} 1200w, ${hotel.image} 1600w`}
                  sizes="(max-width: 767px) 100vw, 512px"
                  src={hotel.image}
                  alt={`Room at ${hotel.name}`}
                  className="w-full h-56 md:h-72 object-cover"
                  loading="lazy"
                />
                <h2 className="absolute inset-x-0 bottom-0 px-4 sm:px-6 pt-12 pb-4 bg-gradient-to-t from-black/80 to-transparent text-sm md:text-base font-body font-normal text-white">
                  {hotel.name}
                </h2>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-6 md:p-8">
            <table className="w-full text-[13px] sm:text-sm md:text-base mb-6">
              <thead>
                <tr className="border-b border-border align-bottom">
                  <th scope="col" className="py-3 pr-2 text-left font-semibold">
                    Room
                  </th>
                  <th scope="col" className="py-3 px-2 text-right font-semibold">
                    Full board
                  </th>
                  <th scope="col" className="py-3 pl-2 text-right font-semibold">
                    Half board
                  </th>
                </tr>
              </thead>
              <tbody>
                {rates.map((rate) => (
                  <tr key={rate.room} className="border-b border-border">
                    <th scope="row" className="py-3 pr-2 text-left font-normal">
                      Deluxe king PV/MV {rate.room} accommodation
                    </th>
                    <td className="py-3 px-2 text-right font-semibold whitespace-nowrap">
                      {rate.fullBoard}
                    </td>
                    <td className="py-3 pl-2 text-right font-semibold whitespace-nowrap">
                      {rate.halfBoard}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="mb-1 text-sm font-semibold">Notes</p>
            <p className="mb-6 text-xs text-muted-foreground whitespace-pre-line">
              {notes}
            </p>

            <Button
              size="lg"
              className="flex w-full md:w-fit mx-auto bg-primary hover:bg-primary/90"
              asChild
            >
              <a href="mailto:reservations@shahdag.az">Book accommodation</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accommodation;
