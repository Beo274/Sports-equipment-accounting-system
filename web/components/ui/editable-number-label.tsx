import { useEffect, useState } from "react";
import { Input } from "./input";
import { cn } from "@/lib/utils";

interface EditableNumberLabelProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
  disabled?: boolean;
  min?: number;
  max?: number;
}

export default function EditableNumberLabel({
  value,
  onChange,
  disabled = false,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
}: EditableNumberLabelProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [innerValue, setInnerValue] = useState(String(value));

  useEffect(() => {
    if (!isEditing) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInnerValue(String(value));
    }
  }, [value, isEditing]);

  const save = () => {
    const newValue = Number(innerValue.replace(",", "."));

    if (
      innerValue.trim() === "" ||
      !Number.isFinite(newValue) ||
      newValue < min
    ) {
      setInnerValue(String(value));
      setIsEditing(false);
      return;
    }

    if (newValue !== value) {
      onChange(newValue);
    }

    setIsEditing(false);
  };

  const cancel = () => {
    setInnerValue(String(value));
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <Input
        disabled={disabled}
        autoFocus
        type="number"
        min={min}
        max={max}
        step="1"
        value={innerValue}
        onChange={(e) => setInnerValue(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.currentTarget.blur();
          }

          if (e.key === "Escape") {
            cancel();
          }
        }}
        className="w-24 h-8"
      />
    );
  }

  return (
    <span
      onClick={() => setIsEditing(true)}
      className={cn("cursor-pointer rounded px-1 hover:bg-accent")}
      title="Нажмите, чтобы изменить цену"
    >
      {value}
    </span>
  );
}
