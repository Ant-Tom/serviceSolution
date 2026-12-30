import { developmentServices } from "@/content/site";
import { DevelopmentPreview } from "./development-preview";
import { Container } from "./sections";

export function Development() {
  return (
    <Container className="py-10 sm:py-14">
      <h2 className="mb-7 text-2xl sm:text-3xl">Что можем сделать</h2>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {developmentServices.map(({ id, name, description, technology }) => (
          <section key={id}>
            <DevelopmentPreview id={id} name={name} />
            <h3 className="mt-5 text-xl sm:text-2xl">{name}</h3>
            <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">{description}</p>
            <p className="mt-3 text-sm font-medium text-link">{technology}</p>
          </section>
        ))}
      </div>
    </Container>
  );
}
