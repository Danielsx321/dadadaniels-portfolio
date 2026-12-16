"use client";

import { useEffect } from "react";
import { captureFirstTouch } from "@/lib/first-touch";

/** Records where this visit started, for the contact form's source line. Renders nothing. */
export function FirstTouchCapture() {
  useEffect(() => {
    captureFirstTouch();
  }, []);
  return null;
}
