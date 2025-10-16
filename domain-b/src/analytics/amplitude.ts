import { AMPLITUDE_API_KEY, isDevelopment } from "../environment";
import * as amplitude from "@amplitude/analytics-browser";
import * as sessionReplay from "@amplitude/session-replay-browser";

export const initializeAmplitude = (): amplitude.Types.AmplitudeReturn<void> | undefined => {
  if (AMPLITUDE_API_KEY) {
    const instance = amplitude.init(AMPLITUDE_API_KEY, {
      autocapture: {
        sessions: true,
        pageViews: false,
        elementInteractions: false,
      },
    });
    return instance;
  } else {
    console.error("AMPLITUDE_API_KEY is not defined");
    return undefined;
  }
};

export const trackEvent = (
  eventName: string, // checkout started
  properties: Record<string, any> = {}
) => {
  // Añadir propiedad "[Amplitude] Session Replay ID" concatenando deviceId y sessionId
  console.log("Tracking event:", eventName, properties);
  amplitude.track(eventName, properties);
};

export const setUserProperties = (
  userId: string,
  properties: Record<string, any>
) => {
  amplitude.setUserId(userId);
  const identify = new amplitude.Identify();
  Object.keys(properties).forEach((key) => {
    identify.set(key, properties[key]);
  });
  amplitude.identify(identify);
};

export const setAmplitudeUserId = (userId: string) => {
  amplitude.setUserId(userId);
};

export const resetUser = () => {
  amplitude.reset();
};

export const getDeviceId = (): string | undefined => {
  return amplitude.getDeviceId();
};

export const getSessionId = (): number | undefined => {
  return amplitude.getSessionId();
}

export const initializeSessionReplay = (sessionId: number, deviceId: string) => {
  sessionReplay.init(AMPLITUDE_API_KEY ? AMPLITUDE_API_KEY : "", {
    sessionId: sessionId,
    deviceId: deviceId,
    // It's recommended to set a sample rate for production use
    logLevel: amplitude.Types.LogLevel.Verbose,
    sampleRate: 1,
  });
};
