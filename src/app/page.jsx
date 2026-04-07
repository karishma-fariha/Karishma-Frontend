import Hero from "@/components/home/Hero";
import NoWorries from "@/components/home/NoWorries";
import ProblemSection from "@/components/home/ProblemSection";
import Image from "next/image";

export default function Home() {
  return (
   <div className="">
    <section>
      <Hero></Hero>
    </section>
    <section>
      <ProblemSection></ProblemSection>
    </section>
    <section>
      <NoWorries></NoWorries>
    </section>
   </div>
  );
}
