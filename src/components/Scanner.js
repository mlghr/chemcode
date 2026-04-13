import Quagga from "@ericblade/quagga2";
import { useEffect } from "react";

const Scanner = ({ scannerRef, cameraId, onDetected }) => {
  useEffect(() => {
    if (!scannerRef.current) return;

    const config = {
      inputStream: {
        type: "LiveStream",
        target: scannerRef.current,
        constraints: {
          deviceId: cameraId ? { exact: cameraId } : undefined,
          facingMode: "environment",
        },
      },
      locate: true,
      frequency: 10,
      numOfWorkers: navigator.hardwareConcurrency || 4,
      decoder: {
        readers: [
          "ean_reader",
          "upc_reader",
          "upc_e_reader",
          "ean_8_reader",
          "code_128_reader",
        ],
      },
    };

    Quagga.init(config, (err) => {
      if (err) {
        console.error("Quagga init error:", err);
        return;
      }

      Quagga.start();
    });

    const handleDetected = (data) => {
      if (onDetected) {
        onDetected(data);
      }
    };

    Quagga.onDetected(handleDetected);

    return () => {
      Quagga.offDetected(handleDetected);
      Quagga.stop();
    };
  }, [cameraId, onDetected, scannerRef]);

  return null;
};

export default Scanner;
