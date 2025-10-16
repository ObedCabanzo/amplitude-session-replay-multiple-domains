"use client";
import { useEffect } from "react";
import {
  initializeAmplitude,
  trackEvent,
  initializeSessionReplay,
  getSessionId,
  getDeviceId,
} from "./amplitude";

const ClientInitializer = () => {
  // Get query params from URL

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const sessionId = queryParams.get("sessionId");
    const deviceId = queryParams.get("deviceId");
    const init = async () => {
      console.log("Initializing Amplitude");
      const amplitudeResponse = initializeAmplitude();
      if (!amplitudeResponse) {
        console.error("Failed to initialize Amplitude");
        return;
      }
      await amplitudeResponse.promise;
      trackEvent("Page Loaded", { page: window.location.pathname, domain: "domain-a" });
    };
    init().then(() => {
      console.log("Amplitude initialized");
      console.log("Session ID:", getSessionId());
      console.log("Device ID:", getDeviceId());
      if (
        sessionId &&
        deviceId &&
        !isNaN(Number(sessionId)) &&
        deviceId.length > 0
      ) {
        initializeSessionReplay(Number(sessionId), deviceId);
      } else {
        initializeSessionReplay(getSessionId() || 0, getDeviceId() || "");
      }
    });
  }, []);
  return <></>;
};

export default ClientInitializer;
