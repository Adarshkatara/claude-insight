"use client";

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-black text-white">
            <Sidebar />

            <div className="flex-1">
                <div className="p-8">
                    <Header />

                    {children}
                </div>
            </div>
        </div>
    );
}