"use client";

import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { genericWhatsAppMessage } from "@/lib/whatsapp";

interface WhatsAppMessageContextValue {
  message: string;
  setMessage: (message: string) => void;
  resetMessage: () => void;
}

const WhatsAppMessageContext = createContext<WhatsAppMessageContextValue>({
  message: genericWhatsAppMessage,
  setMessage: () => {},
  resetMessage: () => {},
});

export function WhatsAppMessageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [message, setMessage] = useState(genericWhatsAppMessage);
  const resetMessage = useCallback(() => setMessage(genericWhatsAppMessage), []);

  return (
    <WhatsAppMessageContext.Provider value={{ message, setMessage, resetMessage }}>
      {children}
    </WhatsAppMessageContext.Provider>
  );
}

export function useWhatsAppMessage() {
  return useContext(WhatsAppMessageContext);
}

/** Renders nothing — sets the shared floating WhatsApp button's message for as long as this page is mounted. */
export function SetWhatsAppContext({ message }: { message: string }) {
  const { setMessage, resetMessage } = useWhatsAppMessage();

  useEffect(() => {
    setMessage(message);
    return () => resetMessage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message]);

  return null;
}
