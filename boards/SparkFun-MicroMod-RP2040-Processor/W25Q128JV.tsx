import type { ChipProps } from "@tscircuit/props"

// SOIC-8: 1.27mm pitch, pad center at ±2.7mm from package center
const pinLabels = {
  pin1: ["CS_N"],
  pin2: ["DO"],
  pin3: ["WP_N"],
  pin4: ["GND"],
  pin5: ["DI"],
  pin6: ["CLK"],
  pin7: ["HOLD_N"],
  pin8: ["VCC"],
} as const

export const W25Q128JV = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      manufacturerPartNumber="W25Q128JVSIQ"
      supplierPartNumbers={{
        jlcpcb: ["C97521"],
      }}
      footprint={
        <footprint>
          {/* Left side pins 1-4, top to bottom */}
          <smtpad
            portHints={["pin1"]}
            pcbX="-2.7mm"
            pcbY="1.905mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin2"]}
            pcbX="-2.7mm"
            pcbY="0.635mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin3"]}
            pcbX="-2.7mm"
            pcbY="-0.635mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin4"]}
            pcbX="-2.7mm"
            pcbY="-1.905mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />

          {/* Right side pins 5-8, bottom to top */}
          <smtpad
            portHints={["pin5"]}
            pcbX="2.7mm"
            pcbY="-1.905mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin6"]}
            pcbX="2.7mm"
            pcbY="-0.635mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin7"]}
            pcbX="2.7mm"
            pcbY="0.635mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin8"]}
            pcbX="2.7mm"
            pcbY="1.905mm"
            width="1.6mm"
            height="0.6mm"
            shape="rect"
          />

          <silkscreenpath
            route={[
              { x: -2.0, y: -2.7 },
              { x: 2.0, y: -2.7 },
              { x: 2.0, y: 2.7 },
              { x: -2.0, y: 2.7 },
              { x: -2.0, y: -2.7 },
            ]}
          />
        </footprint>
      }
      {...props}
    />
  )
}
