export default function handler(req, res) {
  res.status(200).json({
    version: "1.0.1",
    bin: "https://backend-esp32-device.vercel.app/firmware-v1.0.1.bin"
  });
}