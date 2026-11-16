import { Calendar } from "lucide-react";

type AgendaDay = {
  date: string;
  weekday: string;
  event: string;
  rest?: boolean;
};

const agendaData: AgendaDay[] = [
  { weekday: "Thursday", date: "11 March 2027", event: "Opening" },
  { weekday: "Friday", date: "12 March 2027", event: "Sprint" },
  { weekday: "Saturday", date: "13 March 2027", event: "Mixed Relay" },
  { weekday: "Sunday", date: "14 March 2027", event: "Rest Day", rest: true },
  { weekday: "Monday", date: "15 March 2027", event: "Team Race" },
  { weekday: "Tuesday", date: "16 March 2027", event: "Rest Day", rest: true },
  { weekday: "Wednesday", date: "17 March 2027", event: "Individual Race" },
  { weekday: "Thursday", date: "18 March 2027", event: "Vertical Race" },
];

const Agenda = () => {
  return (
    <section id="agenda" className="py-12 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-icon-gold rounded-full px-4 py-2 mb-4">
            <Calendar className="w-5 h-5 text-white" />
            <span className="text-sm font-semibold text-white">
              EVENT SCHEDULE
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary my-4">
            Agenda
          </h2>
          <p className="text-lg text-foreground">
            ISMF World Championships 2027 Shahdag
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-card rounded-xl shadow-lg overflow-hidden">
          <ol className="divide-y divide-border">
            {agendaData.map((day, index) => (
              <li
                key={day.date}
                className="flex items-center gap-4 md:gap-6 px-5 md:px-10 py-4 md:py-5"
              >
                <span className="shrink-0 w-12 text-xs font-semibold text-icon-gold uppercase tracking-wide">
                  Day {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">
                    {day.weekday}, {day.date}
                  </p>
                  <p
                    className={
                      day.rest
                        ? "text-lg italic text-muted-foreground"
                        : "text-lg font-semibold text-primary"
                    }
                  >
                    {day.event}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Agenda;
