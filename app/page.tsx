import PersonaPicker from "./persona-picker";
import { getBundledNightOut } from "@/lib/bundled-night-out";

export default function Home() {
  return <PersonaPicker initialItinerary={getBundledNightOut("margaret")} />;
}
