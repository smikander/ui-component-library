import Card, { CardHeader, CardTitle, CardDescription, CardContent } from "../../components/ui/Card";
import Accordion from "../../components/ui/Accordion";

const accordionItems = [
  {
    value: "general",
    title: "What is a component library?",
    content:
      "A collection of reusable UI components for building consistent user interfaces.",
  },
  {
    value: "technology",
    title: "Which technologies are used?",
    content:
      "React, TypeScript, Tailwind CSS, Vite and Vitest.",
  },
  {
    value: "accessibility",
    title: "Are components accessible?",
    content:
      "Components use semantic HTML, keyboard navigation and appropriate ARIA attributes.",
  },
];


export default function AccordionDemo() {
  return (
    <div className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Single mode</CardTitle>
              <CardDescription>
                One section can be open at a time.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                defaultValue={["general"]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Multiple mode</CardTitle>
              <CardDescription>
                Multiple sections can remain open.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                mode="multiple"
                defaultValue={[
                  "general",
                  "technology",
                ]}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Separated variant</CardTitle>
            </CardHeader>

            <CardContent>
              <Accordion
                items={accordionItems}
                variant="separated"
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Non-collapsible</CardTitle>
              <CardDescription>
                At least one section remains open.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Accordion
                items={[
                  ...accordionItems,
                  {
                    value: "disabled",
                    title: "Unavailable section",
                    content: "Unavailable content",
                    disabled: true,
                  },
                ]}
                collapsible={false}
              />
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
