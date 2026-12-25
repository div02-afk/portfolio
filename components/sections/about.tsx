import userData from "@/config/userData";
import TextButton from "../ui/text-button";

const About = () => {
  const { about, summary } = userData;

  return (
    <section className="border-b border-border border-dashed pt-12">
      <div className="xl:border-x border-border border-dashed p-4 w-full mx-auto space-y-4 py-8 md:py-16">
        <div className="text-muted-foreground justify-between gap-8 rounded-2xl">
          <h1>{about.split(".")[0]}</h1>
          <div className="mt-2">
            {about.split(".")[1].split("software")[0]}
            <span className="border-b border-dashed inline-block border-foreground text-foreground">
              <TextButton text="Software" textSize={16} />
            </span>
            {about.split(".")[1].split("software")[1]}
          </div>
          <p className="mt-4">{summary}</p>
        </div>
      </div>
    </section>
  );
};

export default About;
