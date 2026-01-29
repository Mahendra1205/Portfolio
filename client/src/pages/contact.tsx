import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type Values = z.infer<typeof schema>;

export default function Contact() {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
    mode: "onTouched",
  });

  const isSubmitting = form.formState.isSubmitting;
  const isSubmitted = form.formState.isSubmitSuccessful;

  async function onSubmit(values: Values) {
    await new Promise((r) => setTimeout(r, 650));
    console.log("Contact submit (mock)", values);
  }

  return (
    <div className="relative" data-testid="page-contact">
      <div className="absolute inset-0 grid-glow" />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-16">
        <Header
          eyebrow="Contact"
          title="Send a signal"
          description="Drop a message. In this prototype, we validate and show success — no database yet."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-[1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl border border-white/10 p-6"
            data-testid="card-contact-form"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
                data-testid="form-contact"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-name">Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Your name"
                            className="glass border-white/15 bg-white/5"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-name" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-email">Email</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="you@domain.com"
                            className="glass border-white/15 bg-white/5"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage data-testid="error-email" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel data-testid="label-message">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="What are we building?"
                          className="glass min-h-32 border-white/15 bg-white/5"
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage data-testid="error-message" />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-neon glass w-full border border-white/15 hover:bg-white/10"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>

                <AnimatePresence>
                  {isSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                      className="glass rounded-2xl border border-white/10 p-4 text-sm"
                      data-testid="status-contact-success"
                    >
                      <div className="font-semibold">Signal received.</div>
                      <div className="mt-1 text-muted-foreground">
                        This is a prototype success state. Next step is wiring it to a real API.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Form>
          </motion.div>

          <div className="space-y-4" data-testid="stack-contact-side">
            <SideCard
              title="Fastest reply"
              body="Email is best. If you include a link to a reference vibe, I’ll match it."
              testId="card-contact-fast"
            />
            <SideCard
              title="What to include"
              body="Scope, timeline, budget range, and any must-have interactions."
              testId="card-contact-include"
            />
            <SideCard
              title="Current status"
              body="Frontend prototype with validation + success animation."
              testId="card-contact-status"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl" data-testid={`header-${eyebrow.toLowerCase()}`}>
      <div
        className="text-sm font-mono text-muted-foreground"
        data-testid={`text-${eyebrow.toLowerCase()}-eyebrow`}
      >
        {eyebrow}
      </div>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl"
        data-testid={`text-${eyebrow.toLowerCase()}-title`}
      >
        <span className="gradient-text neon-text">{title}</span>
      </h1>
      <p
        className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base"
        data-testid={`text-${eyebrow.toLowerCase()}-description`}
      >
        {description}
      </p>
    </div>
  );
}

function SideCard({
  title,
  body,
  testId,
}: {
  title: string;
  body: string;
  testId: string;
}) {
  return (
    <div className="glass rounded-3xl border border-white/10 p-5" data-testid={testId}>
      <div className="text-base font-semibold" data-testid={`${testId}-title`}>
        {title}
      </div>
      <div className="mt-2 text-sm text-muted-foreground" data-testid={`${testId}-body`}>
        {body}
      </div>
    </div>
  );
}
