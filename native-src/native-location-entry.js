import { Capacitor } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";

const normalizeError = (error) => {
    const rawCode = String(error?.code ?? "");
    let code = 2;

    if (rawCode === "OS-PLUG-GLOC-0003" || Number(error?.code) === 1) {
        code = 1;
    } else if (rawCode === "OS-PLUG-GLOC-0010" || Number(error?.code) === 3) {
        code = 3;
    } else if (Number(error?.code) === 2) {
        code = 2;
    }

    const normalized = new Error(
        error?.message || "The device location could not be obtained."
    );

    normalized.code = code;
    normalized.nativeCode = rawCode;
    return normalized;
};

const getCurrentPosition = async (options = {}) => {
    try {
        if (!Capacitor.isNativePlatform()) {
            throw Object.assign(
                new Error("Native GPS is available only inside the Android app."),
                { code: 2 }
            );
        }

        let permissions = await Geolocation.checkPermissions();

        const isGranted = (status) =>
            status.location === "granted" ||
            status.coarseLocation === "granted";

        if (!isGranted(permissions)) {
            permissions = await Geolocation.requestPermissions({
                permissions: ["location"]
            });
        }

        if (!isGranted(permissions)) {
            throw Object.assign(
                new Error("Location permission was denied."),
                { code: 1 }
            );
        }

        return await Geolocation.getCurrentPosition(options);
    } catch (error) {
        throw normalizeError(error);
    }
};

window.NativeLocation = Object.freeze({
    isNative: Capacitor.isNativePlatform(),
    getCurrentPosition
});
