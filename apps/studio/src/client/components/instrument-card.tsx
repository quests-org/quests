import instrumentIcon from "@/client/assets/instrument-icon.png";
import { ExternalLink } from "@/client/components/external-link";
import { Button } from "@/client/components/ui/button";
import { Card } from "@/client/components/ui/card";

const INSTRUMENT_URL =
  "https://instrument.work/?utm_source=quests-app&utm_content=new-tab";

/** Points people from Quests to Instrument, the app its team makes today. */
export function InstrumentCard({ onDismiss }: { onDismiss: () => void }) {
  return (
    <Card className="flex-row items-center gap-4 px-4.5 py-4">
      <img alt="" className="size-12 shrink-0" src={instrumentIcon} />
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="text-[15px] font-semibold">
          Instrument, new from the Quests team
        </p>
        <p className="text-[13px] text-pretty text-muted-foreground">
          The best AI workspace for everyday work. Quests will keep working, but
          this is its last update.
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-1">
        <Button
          asChild
          className="bg-[#0e7869] text-[13px] font-semibold text-white hover:bg-[#128a79]"
          size="sm"
        >
          <ExternalLink
            addReferral={false}
            href={INSTRUMENT_URL}
            onClick={onDismiss}
          >
            Get Instrument
          </ExternalLink>
        </Button>
        <Button
          className="text-[13px] text-muted-foreground"
          onClick={onDismiss}
          size="sm"
          variant="ghost"
        >
          Dismiss
        </Button>
      </div>
    </Card>
  );
}
