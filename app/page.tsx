"use client";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import ChartStructure from "@/assets/chart-structure";


interface BoxData {
  id: string;
  digit: string;
  text: string;
  digitX: number;
  digitY: number;
  textX: number;
  textY: number;
  label: string;
}

const DynamicSVGEditor = () => {
  const [boxes, setBoxes] = useState<BoxData[]>([
    { id: "box1", digit: "4", text: "Ascendent / Moon", digitX: 280, digitY: 180, textX: 285, textY: 90, label: "Box 1" },
    { id: "box2", digit: "5", text: "", digitX: 35, digitY: 20, textX: 130, textY: 40, label: "Box 2" },
    { id: "box3", digit: "6", text: "", digitX: 5, digitY: 30, textX: 45, textY: 100, label: "Box 3" },
    { id: "box4", digit: "7", text: "", digitX: 255, digitY: 220, textX: 145, textY: 210, label: "Box 4" },
    { id: "box5", digit: "8", text: "Mars", digitX: 10, digitY: 395, textX: 50, textY: 325, label: "Box 5" },
    { id: "box6", digit: "9", text: "Ketu", digitX: 30, digitY: 420, textX: 140, textY: 390, label: "Box 6" },
    { id: "box7", digit: "10", text: "Mercury", digitX: 285, digitY: 245, textX: 285, textY: 325, label: "Box 7" },
    { id: "box8", digit: "11", text: "Sun", digitX: 530, digitY: 420, textX: 435, textY: 390, label: "Box 8" },
    { id: "box9", digit: "12", text: "Venus", digitX: 545, digitY: 390, textX: 520, textY: 320, label: "Box 9" },
    { id: "box10", digit: "1", text: "", digitX: 320, digitY: 215, textX: 410, textY: 220, label: "Box 10" },
    { id: "box11", digit: "2", text: "Jupyter / Venus", digitX: 545, digitY: 40, textX: 520, textY: 100, label: "Box 11" },
    { id: "box12", digit: "3", text: "Raahu", digitX: 510, digitY: 15, textX: 430, textY: 40, label: "Box 12" },
  ]);

  const updateBox = (id: string, field: 'digit' | 'text', value: string) => {
    setBoxes((prev) =>
      prev.map((box) => (box.id === id ? { ...box, [field]: value } : box))
    );
  };

  const resetValues = () => {
    setBoxes([
      { id: "box1", digit: "", text: "", digitX: 280, digitY: 180, textX: 285, textY: 90, label: "Box 1" },
    { id: "box2", digit: "", text: "", digitX: 35, digitY: 20, textX: 130, textY: 40, label: "Box 2" },
    { id: "box3", digit: "", text: "", digitX: 5, digitY: 30, textX: 45, textY: 100, label: "Box 3" },
    { id: "box4", digit: "", text: "", digitX: 255, digitY: 220, textX: 145, textY: 210, label: "Box 4" },
    { id: "box5", digit: "", text: "", digitX: 10, digitY: 395, textX: 50, textY: 325, label: "Box 5" },
    { id: "box6", digit: "", text: "", digitX: 30, digitY: 420, textX: 140, textY: 390, label: "Box 6" },
    { id: "box7", digit: "", text: "", digitX: 285, digitY: 245, textX: 285, textY: 325, label: "Box 7" },
    { id: "box8", digit: "", text: "", digitX: 530, digitY: 420, textX: 435, textY: 390, label: "Box 8" },
    { id: "box9", digit: "", text: "", digitX: 545, digitY: 390, textX: 520, textY: 320, label: "Box 9" },
    { id: "box10", digit: "", text: "", digitX: 320, digitY: 215, textX: 410, textY: 220, label: "Box 10" },
    { id: "box11", digit: "", text: "", digitX: 545, digitY: 40, textX: 520, textY: 100, label: "Box 11" },
    { id: "box12", digit: "", text: "", digitX: 510, digitY: 15, textX: 430, textY: 40, label: "Box 12" },
    ]);
  };

  return (
    <div className="w-full min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Dynamic Chart Editor
          </h1>
          <p className="text-muted-foreground">
            Edit digit and text for each of the 12 boxes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* SVG Display */}
          <Card className="p-4 md:p-6">
            <h2 className="text-xl font-semibold mb-4">Preview</h2>
            <div className="relative border rounded-lg bg-white p-4 overflow-auto">
              <svg
                width="573"
                height="422"
                viewBox="0 0 573 422"
                className="w-full h-auto"
              >
                {/* Base SVG structure */}
                <ChartStructure />
                
                {/* Overlay editable digits and text for each box */}
                {boxes.map((box) => {
                  const textLines = box.text.split('\n');
                  return (
                    <g key={box.id}>
                      {/* Digit in corner */}
                      <text
                        x={box.digitX}
                        y={box.digitY}
                        fill="#dc2626"
                        fontSize="16"
                        fontWeight="bold"
                        fontFamily="Arial"
                      >
                        {box.digit}
                      </text>
                      
                      {/* Text in middle */}
                      {textLines.map((line, idx) => (
                        <text
                          key={idx}
                          x={box.textX}
                          y={box.textY + (idx * 14)}
                          fill="#2563eb"
                          fontSize="12"
                          fontWeight="500"
                          fontFamily="Arial"
                          textAnchor="middle"
                        >
                          {line}
                        </text>
                      ))}
                    </g>
                  );
                })}
              </svg>
            </div>
          </Card>

          {/* Controls */}
          <Card className="p-4 md:p-6 max-h-[800px] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 sticky top-0 bg-card z-10 pb-2">
              <h2 className="text-xl font-semibold">Edit Values</h2>
              <Button onClick={resetValues} variant="outline" size="sm">
                Reset All
              </Button>
            </div>
            
            <div className="space-y-6">
              {boxes.map((box) => (
                <div key={box.id} className="space-y-3 pb-4 border-b last:border-0">
                  <h3 className="font-semibold text-sm text-accent">{box.label}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor={`${box.id}-digit`} className="text-xs font-medium text-muted-foreground">
                        Digit (Corner)
                      </Label>
                      <Input
                        id={`${box.id}-digit`}
                        type="text"
                        value={box.digit}
                        onChange={(e) => updateBox(box.id, 'digit', e.target.value)}
                        className="w-full"
                        placeholder="Digit..."
                      />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <Label htmlFor={`${box.id}-text`} className="text-xs font-medium text-muted-foreground">
                        Center Text
                      </Label>
                      <Textarea
                        id={`${box.id}-text`}
                        value={box.text}
                        onChange={(e) => updateBox(box.id, 'text', e.target.value)}
                        className="w-full min-h-[70px] font-mono text-sm"
                        placeholder="Enter text (use multiple lines)..."
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <h3 className="text-sm font-semibold mb-2">Tips:</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Red numbers = Corner digits</li>
                <li>• Blue text = Center content (supports multiple lines)</li>
                <li>• All changes update in real-time</li>
                <li>• Click Reset to restore defaults</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DynamicSVGEditor;
