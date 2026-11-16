import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleQuestion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqs = [
    {
      question: "Do I need a visa to Azerbaijan?",
      answer: (
        <>
          <p className="mb-4">
            A printed visa is required to enter Azerbaijan. Please submit your
            visa application at least 7 working days before travel. Standard
            visa processing takes approximately 3 working days. Urgent visa
            processing takes 3 hours.
          </p>
          <p className="mb-4">
            Please refer to the following website for visa requirements and the
            application form:{" "}
            <a
              href="https://evisa.gov.az/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              https://evisa.gov.az/en/
            </a>
          </p>
          <p>
            For additional information, please contact:{" "}
            <a
              href="mailto:office@wintersports.az"
              className="text-primary hover:underline font-medium"
            >
              office@wintersports.az
            </a>
          </p>
          <h4 className="font-semibold mt-6 mb-2">Radio and drones</h4>
          <p className="mb-4">
            For teams travelling with radios or other equipment that may require
            a customs declaration, the necessary forms can be completed online 2
            months before arrival.
          </p>
          <p>
            Declaration forms for radios and other regulated equipment can be
            completed through the following portal:{" "}
            <a
              href="https://e.customs.gov.az/for-individuals"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              https://e.customs.gov.az/for-individuals
            </a>
          </p>
        </>
      ),
    },
    {
      question: "How can I get to Shahdag from Baku?",
      answer: (
        <>
          <p className="mb-4">
            For your convenience, a shuttle bus between Baku and Shahdag is
            available at a special rate.
          </p>
          <p className="mb-4">
            To reserve a seat, please contact us in advance at{" "}
            <a
              href="mailto:info@wintersports.az"
              className="text-primary hover:underline font-medium"
            >
              info@wintersports.az
            </a>
            .
          </p>
          <p>
            Enjoy a comfortable journey, allowing you to focus on the upcoming
            adventure. The schedule will be shared a week prior to the race.
          </p>
        </>
      ),
    },
    {
      question: "How can I book accommodation?",
      answer: (
        <p>
          To book accommodation, simply select one of the options mentioned
          above and email us at{" "}
          <a
            href="mailto:reservations@shahdag.az"
            className="text-primary hover:underline font-medium"
          >
            reservations@shahdag.az
          </a>
          .
        </p>
      ),
    },
    {
      question: "I have questions. Who can I contact?",
      answer: (
        <>
          <p className="mb-2">
            For race questions:{" "}
            <a
              href="mailto:info@wintersports.az"
              className="text-primary hover:underline font-medium"
            >
              info@wintersports.az
            </a>
          </p>
          <p>
            For accommodation:{" "}
            <a
              href="mailto:reservations@shahdag.az"
              className="text-primary hover:underline font-medium"
            >
              reservations@shahdag.az
            </a>
          </p>
        </>
      ),
    },
    {
      question: "What are the guidelines for media?",
      answer: (
        <>
          <p className="mb-4">
            Please submit your accreditation application at least 30 working
            days before your trip.
          </p>
          <p>
            Media accreditation does not cover drone use or filming at specific
            locations, so these need a separate application. Drone approval can
            take up to two months, so please apply early.
          </p>
        </>
      ),
    },
  ];

  return (
    <section
      id="faq"
      className="faq mb-16 md:py-24 px-4 bg-background scroll-mt-20"
    >
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Frequently Asked Questions
        </h1>

        <div className="">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  onClick={() => toggleQuestion(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="text-lg md:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="text-foreground leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
