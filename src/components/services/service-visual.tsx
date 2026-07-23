"use client";

import { VisualChrome } from "@/components/services/visuals/visual-chrome";
import { WebsiteVisual } from "@/components/services/visuals/website-visual";
import { BookingVisual } from "@/components/services/visuals/booking-visual";
import { AutomationVisual } from "@/components/services/visuals/automation-visual";
import { AiVisual } from "@/components/services/visuals/ai-visual";
import { MarketingVisual } from "@/components/services/visuals/marketing-visual";
import { AnalyticsVisual } from "@/components/services/visuals/analytics-visual";
import { LocalBusinessVisual } from "@/components/services/visuals/local-business-visual";

type Accent = "lime" | "cyan";
type Variant =
  | "websites"
  | "booking"
  | "automations"
  | "analytics"
  | "googleBusiness"
  | "social"
  | "ai";

const accentHex: Record<Accent, string> = {
  lime: "#C9FF3D",
  cyan: "#37DFFF",
};

export function ServiceVisual({
  variant,
  accent,
}: {
  variant: Variant;
  accent: Accent;
}) {
  const color = accentHex[accent];

  return (
    <VisualChrome>
      {variant === "websites" && <WebsiteVisual color={color} />}
      {variant === "booking" && <BookingVisual color={color} />}
      {variant === "automations" && <AutomationVisual color={color} />}
      {variant === "ai" && <AiVisual color={color} />}
      {variant === "social" && <MarketingVisual color={color} />}
      {variant === "analytics" && <AnalyticsVisual color={color} />}
      {variant === "googleBusiness" && <LocalBusinessVisual color={color} />}
    </VisualChrome>
  );
}
