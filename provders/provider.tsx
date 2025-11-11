"use client";

import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import QueryProvider from "@/provders/query.provider";
import Navbar from "@/components/navbar";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <MantineProvider>
        <Notifications position="top-right" />
        <Navbar />
        {children}
      </MantineProvider>
    </QueryProvider>
  );
}
