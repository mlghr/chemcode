import { useRef, useState } from "react";
import Scanner from "./components/Scanner";
import { useCamera } from "./hooks/useCamera";
import { useScanner } from "./hooks/useScanner";
import { stopCamera } from "./services/quaggaService";

const App = () => {
  const [scanning, setScanning] = useState(false);
  const scannerRef = useRef(null);

  const { cameras, cameraId, setCameraId, error, torchOn, toggleTorch } =
    useCamera();
  const { results, handleDetected, clearResults } = useScanner();

  const toggleScanning = () => {
    if (scanning) {
      setScanning(false);
      stopCamera(scannerRef);
    } else {
      setScanning(true);
    }
  };

  return (
    <div>
      {error && <p>{JSON.stringify(error)}</p>}

      <select onChange={(e) => setCameraId(e.target.value)}>
        {cameras.map((c) => (
          <option key={c.deviceId} value={c.deviceId}>
            {c.label || c.deviceId}
          </option>
        ))}
      </select>

      <button onClick={toggleTorch}>
        {torchOn ? "Disable Torch" : "Enable Torch"}
      </button>

      <button onClick={toggleScanning}>{scanning ? "Stop" : "Start"}</button>

      <button onClick={clearResults}>Clear</button>

      <ul>
        {results.map((r, i) => (
          <li key={`${r.codeResult?.code}-${i}`}>{r.codeResult?.code}</li>
        ))}
      </ul>

      <div ref={scannerRef}>
        {scanning && (
          <Scanner
            scannerRef={scannerRef}
            cameraId={cameraId}
            onDetected={handleDetected}
          />
        )}
      </div>
    </div>
  );
};

export default App;
