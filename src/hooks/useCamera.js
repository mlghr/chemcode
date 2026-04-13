import Quagga from "@ericblade/quagga2";
import { useCallback, useEffect, useState } from "react";

export const useCamera = () => {
  const [cameras, setCameras] = useState([]);
  const [cameraId, setCameraId] = useState(null);
  const [error, setError] = useState(null);
  const [torchOn, setTorch] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        await Quagga.CameraAccess.request(null, {});
        await Quagga.CameraAccess.release();
        const cams = await Quagga.CameraAccess.enumerateVideoDevices();
        setCameras(cams);
        Quagga.CameraAccess.disableTorch();
      } catch (err) {
        setError(err);
      }
    };

    init();
  }, []);

  const toggleTorch = useCallback(() => {
    const next = !torchOn;
    setTorch(next);

    if (next) {
      Quagga.CameraAccess.enableTorch();
    } else {
      Quagga.CameraAccess.disableTorch();
    }
  }, [torchOn]);

  return {
    cameras,
    cameraId,
    setCameraId,
    error,
    torchOn,
    toggleTorch,
  };
};
