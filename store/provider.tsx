"use client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from ".";
import CartDrawer from "@/components/CartDrawer";

export default function ReduxProvider({children,}: {children: React.ReactNode;}) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
        <CartDrawer />
      </PersistGate>
    </Provider>
  );
}
