import Quagga from "@ericblade/quagga2";

export const stopCamera = (scannerRef) => {
  Quagga.stop();

  const stream = Quagga.CameraAccess.getActiveStream?.();
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
  }

  if (scannerRef.current) {
    const video = scannerRef.current.querySelector("video");
    if (video) {
      video.pause();
      video.srcObject = null;
      video.remove();
    }

    const canvas = scannerRef.current.querySelector("canvas");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
};
