import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How can I search for properties on your platform?",
    answer: "Simply use our advanced search filters on the homepage. You can search by location, property type, budget, BHK configuration, and many other parameters to find properties that match your requirements."
  },
  {
    question: "Is there any charge to list my property?",
    answer: "No, listing your property on Dream Properties is completely free. You can post unlimited properties and get genuine buyer or tenant leads at zero cost."
  },
  {
    question: "How do I know if a property listing is genuine?",
    answer: "We verify all property listings and owners. Look for the 'Verified' badge on listings. We also have a strict policy against fake listings and regularly monitor all posted properties."
  },
  {
    question: "Can I get home loan assistance?",
    answer: "Yes! We partner with 40+ leading banks and financial institutions. Our experts help you compare rates, check eligibility, and get the best home loan deals with minimal documentation."
  },
  {
    question: "What is the typical property buying process?",
    answer: "The process involves: 1) Property search and shortlisting, 2) Site visits, 3) Negotiation and agreement, 4) Documentation and legal verification, 5) Home loan approval (if required), 6) Final payment and registration."
  },
  {
    question: "Do you provide legal assistance for property transactions?",
    answer: "Yes, we have a team of legal experts who can help you with property documentation, title verification, agreement drafting, and registration processes to ensure a secure transaction."
  }
];

export function FAQ() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about finding your dream property</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
