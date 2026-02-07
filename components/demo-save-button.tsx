"use client"

import { SaveButton } from "@/components/ui/save-button"

export function SaveButtonDemo() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <SaveButton 
        text={{
          idle: "Save me, please!",
          saving: "Working on it...",
          saved: "Saved! Woohoo!"
        }}
      />
    </div>
  )
}
