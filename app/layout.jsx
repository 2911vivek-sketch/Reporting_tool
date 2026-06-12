"use client";

import { Suspense } from "react";
import store from "@/shared/redux/store";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import LayoutContent from "./layoutContent";


const RootLayout = ({ children }) => {

  return (
    <>
      <Toaster />
      <Provider store={store}>

        <LayoutContent>
          {children}
          <Suspense fallback={null}>
          </Suspense>
        </LayoutContent>
      </Provider>
    </>
  );
};

export default RootLayout;