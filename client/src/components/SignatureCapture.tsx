import { useRef, useState, useEffect } from "react";
import { Eraser, Check, RotateCcw, Pen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface SignatureCaptureProps {
  isOpen: boolean;
  onClose: () => void;
  onSignatureComplete: (signatureData: {
    signatureImage: string;
    signatureHash: string;
    timestamp: string;
    signerName: string;
  }) => void;
  signerName?: string;
}

export function SignatureCapture({ 
  isOpen, 
  onClose, 
  onSignatureComplete,
  signerName: initialSignerName = ""
}: SignatureCaptureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [signerName, setSignerName] = useState(initialSignerName);
  const [strokeColor, setStrokeColor] = useState("#1e3a5f");
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isOpen && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setHasSignature(false);
      }
    }
    if (initialSignerName) {
      setSignerName(initialSignerName);
    }
  }, [isOpen, initialSignerName]);

  const getEventPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ("touches" in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY
      };
    } else {
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDrawing(true);
    const pos = getEventPos(e);
    setLastPos(pos);
    setHasSignature(true);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    const currentPos = getEventPos(e);

    ctx.beginPath();
    ctx.moveTo(lastPos.x, lastPos.y);
    ctx.lineTo(currentPos.x, currentPos.y);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();

    setLastPos(currentPos);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const generateHash = async (data: string): Promise<string> => {
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);
    const hashBuffer = await crypto.subtle.digest("SHA-256", dataBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  };

  const handleComplete = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !hasSignature || !signerName.trim()) return;

    const signatureImage = canvas.toDataURL("image/png");
    const timestamp = new Date().toISOString();
    
    // Create hash from signature data + timestamp + signer name
    const dataToHash = signatureImage + timestamp + signerName;
    const signatureHash = await generateHash(dataToHash);

    onSignatureComplete({
      signatureImage,
      signatureHash,
      timestamp,
      signerName: signerName.trim()
    });
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Pen className="w-5 h-5 text-primary" />
            Capture Digital Signature
          </DialogTitle>
          <DialogDescription>
            Sign in the box below using your mouse or finger. This signature will be cryptographically secured.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="signerName">Signer Name *</Label>
            <Input
              id="signerName"
              value={signerName}
              onChange={(e) => setSignerName(e.target.value)}
              placeholder="Enter your full name"
              data-testid="input-signer-name"
            />
          </div>

          <div className="space-y-2">
            <Label>Signature *</Label>
            <div className="border-2 border-border rounded-lg overflow-hidden bg-white">
              <canvas
                ref={canvasRef}
                width={400}
                height={200}
                className="w-full cursor-crosshair touch-none"
                style={{ aspectRatio: "2/1" }}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                data-testid="canvas-signature"
              />
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Draw your signature using mouse or touch
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={clearCanvas}
              className="gap-2"
              data-testid="button-clear-signature"
            >
              <Eraser className="w-4 h-4" />
              Clear
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStrokeColor("#1e3a5f")}
              className={`gap-2 ${strokeColor === "#1e3a5f" ? "ring-2 ring-primary" : ""}`}
              data-testid="button-color-blue"
            >
              <div className="w-4 h-4 rounded-full bg-[#1e3a5f]" />
              Blue
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStrokeColor("#000000")}
              className={`gap-2 ${strokeColor === "#000000" ? "ring-2 ring-primary" : ""}`}
              data-testid="button-color-black"
            >
              <div className="w-4 h-4 rounded-full bg-black" />
              Black
            </Button>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleComplete}
            disabled={!hasSignature || !signerName.trim()}
            data-testid="button-confirm-signature"
          >
            <Check className="w-4 h-4 mr-2" />
            Confirm Signature
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
