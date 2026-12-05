import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import startPage from "@/assets/01-start-page.png.asset.json";
import watchOverview from "@/assets/02-watch-overview.png.asset.json";
import alertEscalated from "@/assets/03-alert-escalated.png.asset.json";
import aiDraftApprove from "@/assets/04-ai-draft-approve.png.asset.json";
import trustChecklist from "@/assets/05-trust-checklist.png.asset.json";
import treeChangedReading from "@/assets/06-tree-changed-reading.png.asset.json";

type Shot = {
  src: string;
  title: string;
  caption: string;
};

// GitHub Pages does not serve Lovable's asset paths; use the published host.
const assetOrigin = "https://flexi-grid-trust.lovable.app";

const shots: Shot[] = [
  {
    src: `${assetOrigin}${startPage.url}`,
    title: "Start as either side",
    caption:
      'Pick utility or aggregator. Every scenario is labelled simulated, measured, or your own data.',
  },
  {
    src: `${assetOrigin}${watchOverview.url}`,
    title: "One live view of the day",
    caption:
      "Every 15-minute reading is checked against the limit in force as the day runs.",
  },
  {
    src: `${assetOrigin}${alertEscalated.url}`,
    title: "Rules decide, not AI",
    caption:
      "A site over its limit two intervals in a row is escalated to the utility by a fixed rule, with the exact readings as evidence.",
  },
  {
    src: `${assetOrigin}${aiDraftApprove.url}`,
    title: "AI drafts, a person sends",
    caption:
      "The AI writes the message and says why. Nothing goes out until someone approves it.",
  },
  {
    src: `${assetOrigin}${trustChecklist.url}`,
    title: "Can you trust today's readings?",
    caption:
      "Eight checks, each with its proof one click away. Here, three stored readings no longer match what arrived.",
  },
  {
    src: `${assetOrigin}${treeChangedReading.url}`,
    title: "Find the changed reading",
    caption:
      "Follow the red branch down to the reading that was edited, and see the original value it arrived with.",
  },
];

type InsideTheDemoProps = {
  id?: string;
};

const InsideTheDemo = ({ id = "demo" }: InsideTheDemoProps) => {
  const [active, setActive] = useState<Shot | null>(null);

  return (
    <section id={id} className="py-28 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-14 text-foreground">
          Inside the demo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {shots.map((shot) => (
            <div key={shot.title}>
              <button
                type="button"
                onClick={() => setActive(shot)}
                aria-label={`Open ${shot.title} full size`}
                className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={shot.src}
                  alt={shot.title}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-contain"
                />
              </button>
              <h3 className="mt-4 font-semibold text-foreground">
                {shot.title}
              </h3>
              <p className="mt-1 text-muted-foreground leading-relaxed">
                {shot.caption}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-muted-foreground">
          Screenshots from the GridForge demo. All companies, sites and data
          shown are fictional or simulated.
        </p>
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActive(null);
        }}
      >
        <DialogContent className="w-auto max-w-[92vw] rounded-xl border-border bg-card p-3">
          <DialogTitle className="sr-only">{active?.title}</DialogTitle>
          <DialogDescription className="sr-only">
            {active?.caption}
          </DialogDescription>
          {active && (
            <img
              src={active.src}
              alt={active.title}
              className="block max-h-[85vh] w-auto max-w-full object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default InsideTheDemo;
