import React from 'react';
import type { ViewState } from "../types/state";

interface LayoutProps {
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ onNavigate, children })  => {

    return (
        <div>
            <header>
                <h1>Admin</h1>
            </header>

            <nav>
                <button type="button" onClick={() => onNavigate({ name: 'users' })}>
                    Users
                </button>
            </nav>

            <main>{children}</main>
        </div>
    );
}