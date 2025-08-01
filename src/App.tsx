import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Layout } from "./layout/Layout";

import { Dashboard } from "pages/Dashboard/Dashboard";
import { Events } from "pages/Events/Events";
import { MyTeam } from "pages/MyTeam/MyTeam";
import { TeamIndex } from "pages/MyTeam/TeamIndex";
import { MyNetwork } from "pages/MyNetwork/MyNetwork";
import { NetworkIndex } from "pages/MyNetwork/NetworkIndex";
import { MyPlaymate } from "pages/MyPlaymate/MyPlaymate";
import { Settings } from "pages/Settings/Settings";
import { LoginRegister } from "pages/LoginRegister/LoginRegister";

import "@fontsource/public-sans/300.css";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "@fontsource/public-sans/800.css";
import "./global.css";

import { createWeb3Modal } from "@web3modal/wagmi/react";
import { defaultWagmiConfig } from "@web3modal/wagmi/react/config";

import { WagmiProvider } from "wagmi";
import { arbitrum, mainnet } from "wagmi/chains";

const projectId = "bc998427ddd3482b0e23c1ab9693e33a";
// 2. Create wagmiConfig
const metadata = {
  name: "Web3Modal",
  description: "Web3Modal Example",
  url: "https://web3modal.com", // origin must match your domain & subdomain
  icons: ["https://avatars.githubusercontent.com/u/37784886"],
};
const chains = [mainnet, arbitrum] as const;

const config = defaultWagmiConfig({
  projectId,
  chains,
  metadata,
});
// 3. Create modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: true,
  enableOnramp: true,
});
const router = createBrowserRouter([
  {
    path: "",
    Component: Layout,
    children: [
      {
        path: "/",
        Component: Dashboard,
      },
      {
        path: "/dashboard",
        Component: Dashboard,
      },
      {
        path: "/playmate/index",
        Component: MyPlaymate,
      },
      {
        path: "/team",
        Component: MyTeam,
      },
      {
        path: "/team/index",
        Component: TeamIndex,
      },
      {
        path: "/events",
        Component: Events,
      },
      {
        path: "/network",
        Component: MyNetwork,
      },
      {
        path: "/network/index",
        Component: NetworkIndex,
      },
      {
        path: "/login",
        Component: LoginRegister,
      },
      {
        path: "/settings",
        Component: Settings,
      },
    ],
  },
]);
// password123
export function App() {
  React.useLayoutEffect(() => {
    let root = document.documentElement;
    const vh = Math.max(root.clientHeight || 0, window.innerHeight || 0);
    root.style.setProperty("--app-root-winh", `${vh}px`);
  }, []);

  return (
    <React.Fragment>
      <WagmiProvider config={config}>
        <RouterProvider router={router} />
      </WagmiProvider>
    </React.Fragment>
  );
}
