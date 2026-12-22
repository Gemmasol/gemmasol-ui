import type { Meta, StoryObj } from "@storybook/react-vite";

import { Pagination } from "./pagination.js";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  args: { page: 2, pageCount: 12, total: 2534, prevHref: "#pagina-1", nextHref: "#pagina-3" },
  argTypes: { link: { control: false } },
} satisfies Meta<typeof Pagination>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
/** Without an href the button is disabled. */
export const FirstPage: Story = { args: { page: 1, prevHref: null } };
export const NamedItems: Story = { args: { page: 1, pageCount: 1, total: 1, prevHref: null, nextHref: null, noun: ["registo", "registos"] } };
