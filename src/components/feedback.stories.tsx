import type { Meta, StoryObj } from "@storybook/react-vite";
import { Info } from "lucide-react";

import { Button } from "./button.js";
import { Loading, Skeleton, Tooltip } from "./feedback.js";

const meta = {
  title: "Feedback/Loading, Skeleton, Tooltip",
  component: Loading,
  subcomponents: { Skeleton, Tooltip } as never,
  args: { label: "A carregar…", showLabel: true },
} satisfies Meta<typeof Loading>;
export default meta;
type Story = StoryObj<typeof meta>;

export const LoadingDefault: Story = { name: "Loading" };
/** The shape of what is coming, while it loads. */
export const Skeletons: Story = { parameters: { controls: { disable: true } }, render: () => <div className="grid max-w-md gap-2"><Skeleton className="h-6 w-1/2" /><Skeleton className="h-4" /><Skeleton className="h-4 w-5/6" /></div> };
/** Hover or focus the button. A tooltip explains; it never holds what the user must read. */
export const TooltipOnFocus: Story = { parameters: { controls: { disable: true } }, name: "Tooltip", render: () => <Tooltip label="Mais informação"><Button variant="ghost" size="icon-md" aria-label="Mais informação"><Info aria-hidden="true" /></Button></Tooltip> };
