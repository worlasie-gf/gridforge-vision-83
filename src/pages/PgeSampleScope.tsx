import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PgeSampleLayout from "@/components/PgeSampleLayout";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { pgeSampleLinks, sampleDestination } from "@/lib/pge-sample";

const choices = ["Usage data (interval)", "Account numbers", "Billing and rate schedule"];

export default function PgeSampleScope() {
  const [selected, setSelected] = useState(choices.map(() => true));
  const [message, setMessage] = useState("");
  const approve = () => {
    const destination = sampleDestination(pgeSampleLinks.approve);
    if (destination) window.location.assign(destination);
    else setMessage("This is a sample selection. No authorization has been granted or submitted to PG&E.");
  };
  return (
    <PgeSampleLayout title="PG&E data sharing scope">
      <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">Choose what to share</h1>
      <p className="mt-4 text-muted-foreground">PG&amp;E electricity data · Electric only</p>
      <fieldset className="mt-8 border-y border-border py-2">
        <legend className="sr-only">Data sharing scope</legend>
        {choices.map((choice, index) => (
          <div key={choice} className="flex items-center gap-3 py-4">
            <Checkbox id={`scope-${index}`} checked={selected[index]} onCheckedChange={(checked) => setSelected((values) => values.map((value, i) => i === index ? checked === true : value))} />
            <Label htmlFor={`scope-${index}`} className="cursor-pointer text-base leading-relaxed">{choice}</Label>
          </div>
        ))}
      </fieldset>
      <div className="mt-7 space-y-3">
        <Label htmlFor="pge-history">History</Label>
        <Select defaultValue="two-years">
          <SelectTrigger id="pge-history" className="bg-card"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="two-years">Up to 2 years</SelectItem></SelectContent>
        </Select>
      </div>
      <Button onClick={approve} size="lg" className="mt-8 w-full sm:w-auto">Approve and continue <ArrowRight /></Button>
      <p className="mt-6 text-sm text-muted-foreground">
        Read our{" "}
        <Link to="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link to="/security" className="text-foreground underline underline-offset-4 hover:text-primary">
          Security practices
        </Link>
        .
      </p>
      {message && <p role="status" className="mt-4 text-sm leading-relaxed text-muted-foreground">{message}</p>}
    </PgeSampleLayout>
  );
}