import QuoteBox from "@/components/QuoteBox";
import { Button } from "@/components/ui/button";

export default function Home() {
  const isaiahIsTheBest = "heck yeah";
  
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Lawn and Order</h1>
      
      <QuoteBox />
    </main>
  );
}
