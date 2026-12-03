import { Collection } from "@/components/sections/Collection";
import { Finale } from "@/components/sections/Finale";
import { Hero } from "@/components/sections/Hero";
import { Notes } from "@/components/sections/Notes";
import { Process } from "@/components/sections/Process";
import { AppShell } from "@/components/ui/AppShell";

export default function Page() {
  return (
    <AppShell>
      <Hero />
      <Notes />
      <Process />
      <Collection />
      <Finale />
    </AppShell>
  );
}
