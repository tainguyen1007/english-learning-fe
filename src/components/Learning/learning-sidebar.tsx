import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { ScrollArea } from "../ui/scroll-area";

const LearningSidebar = () => {
  return (
    <div className="border-r">
      <p className="text-center p-5">Tiếng Anh</p>
      <ScrollArea className="h-200">
        <Accordion multiple>
          {Array.from({ length: 5 }, (_, i) => {
            return (
              <AccordionItem key={i}>
                <AccordionTrigger className="p-4">
                  {i + 1}. Bước đầu tiên
                </AccordionTrigger>
                <AccordionContent className="px-3 space-y-2">
                  {Array.from({ length: 5 }, (_, index) => {
                    return (
                      <div
                        key={index}
                        className="cursor-pointer hover:bg-muted p-4"
                      >
                        {i + 1}.{index + 1} Chào tiếng Anh
                      </div>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </ScrollArea>
    </div>
  );
};

export default LearningSidebar;
