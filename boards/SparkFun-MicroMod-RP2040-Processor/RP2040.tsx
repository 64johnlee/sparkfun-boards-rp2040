import type { ChipProps } from "@tscircuit/props"

// QFN-56 7×7mm 0.4mm pitch
// Bottom: pins 1-14 (L→R), Right: 15-28 (B→T), Top: 29-42 (R→L), Left: 43-56 (T→B)
const pinLabels = {
  pin1: ["IOVDD"],
  pin2: ["GPIO0"],
  pin3: ["GPIO1"],
  pin4: ["GPIO2"],
  pin5: ["GPIO3"],
  pin6: ["GPIO4"],
  pin7: ["GPIO5"],
  pin8: ["GPIO6"],
  pin9: ["GPIO7"],
  pin10: ["GPIO8"],
  pin11: ["GPIO9"],
  pin12: ["GPIO10"],
  pin13: ["GPIO11"],
  pin14: ["GPIO12"],
  pin15: ["GPIO13"],
  pin16: ["GPIO14"],
  pin17: ["GPIO15"],
  pin18: ["TESTEN"],
  pin19: ["XIN"],
  pin20: ["XOUT"],
  pin21: ["DVDD1"],
  pin22: ["USB_DM"],
  pin23: ["USB_DP"],
  pin24: ["USB_VDD"],
  pin25: ["ADC_AVDD"],
  pin26: ["GPIO26"],
  pin27: ["GPIO27"],
  pin28: ["GPIO28"],
  pin29: ["GPIO29"],
  pin30: ["VREG_VIN"],
  pin31: ["VREG_VOUT"],
  pin32: ["GPIO25"],
  pin33: ["GPIO24"],
  pin34: ["GPIO23"],
  pin35: ["GPIO22"],
  pin36: ["RUN"],
  pin37: ["GPIO21"],
  pin38: ["GPIO20"],
  pin39: ["GPIO19"],
  pin40: ["GPIO18"],
  pin41: ["GPIO17"],
  pin42: ["GPIO16"],
  pin43: ["SWDIO"],
  pin44: ["SWCLK"],
  pin45: ["DVDD2"],
  pin46: ["QSPI_SD3"],
  pin47: ["QSPI_SD2"],
  pin48: ["QSPI_SD1"],
  pin49: ["QSPI_SD0"],
  pin50: ["QSPI_CSn"],
  pin51: ["QSPI_SCLK"],
  pin52: ["DVDD3"],
  pin53: ["GND1"],
  pin54: ["IOVDD2"],
  pin55: ["GND2"],
  pin56: ["GND3"],
  pin57: ["EP"],
} as const

export const RP2040 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      manufacturerPartNumber="RP2040"
      supplierPartNumbers={{
        jlcpcb: ["C2040"],
      }}
      footprint={
        <footprint>
          {/* Bottom side: pins 1-14, L→R, y=-3.85mm */}
          <smtpad
            portHints={["pin1"]}
            pcbX="-2.6mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin2"]}
            pcbX="-2.2mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin3"]}
            pcbX="-1.8mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin4"]}
            pcbX="-1.4mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin5"]}
            pcbX="-1.0mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin6"]}
            pcbX="-0.6mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin7"]}
            pcbX="-0.2mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin8"]}
            pcbX="0.2mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin9"]}
            pcbX="0.6mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin10"]}
            pcbX="1.0mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin11"]}
            pcbX="1.4mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin12"]}
            pcbX="1.8mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin13"]}
            pcbX="2.2mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin14"]}
            pcbX="2.6mm"
            pcbY="-3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />

          {/* Right side: pins 15-28, B→T, x=+3.85mm */}
          <smtpad
            portHints={["pin15"]}
            pcbX="3.85mm"
            pcbY="-2.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin16"]}
            pcbX="3.85mm"
            pcbY="-2.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin17"]}
            pcbX="3.85mm"
            pcbY="-1.8mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin18"]}
            pcbX="3.85mm"
            pcbY="-1.4mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin19"]}
            pcbX="3.85mm"
            pcbY="-1.0mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin20"]}
            pcbX="3.85mm"
            pcbY="-0.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin21"]}
            pcbX="3.85mm"
            pcbY="-0.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin22"]}
            pcbX="3.85mm"
            pcbY="0.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin23"]}
            pcbX="3.85mm"
            pcbY="0.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin24"]}
            pcbX="3.85mm"
            pcbY="1.0mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin25"]}
            pcbX="3.85mm"
            pcbY="1.4mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin26"]}
            pcbX="3.85mm"
            pcbY="1.8mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin27"]}
            pcbX="3.85mm"
            pcbY="2.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin28"]}
            pcbX="3.85mm"
            pcbY="2.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />

          {/* Top side: pins 29-42, R→L, y=+3.85mm */}
          <smtpad
            portHints={["pin29"]}
            pcbX="2.6mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin30"]}
            pcbX="2.2mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin31"]}
            pcbX="1.8mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin32"]}
            pcbX="1.4mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin33"]}
            pcbX="1.0mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin34"]}
            pcbX="0.6mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin35"]}
            pcbX="0.2mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin36"]}
            pcbX="-0.2mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin37"]}
            pcbX="-0.6mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin38"]}
            pcbX="-1.0mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin39"]}
            pcbX="-1.4mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin40"]}
            pcbX="-1.8mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin41"]}
            pcbX="-2.2mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin42"]}
            pcbX="-2.6mm"
            pcbY="3.85mm"
            width="0.27mm"
            height="1.5mm"
            shape="rect"
          />

          {/* Left side: pins 43-56, T→B, x=-3.85mm */}
          <smtpad
            portHints={["pin43"]}
            pcbX="-3.85mm"
            pcbY="2.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin44"]}
            pcbX="-3.85mm"
            pcbY="2.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin45"]}
            pcbX="-3.85mm"
            pcbY="1.8mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin46"]}
            pcbX="-3.85mm"
            pcbY="1.4mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin47"]}
            pcbX="-3.85mm"
            pcbY="1.0mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin48"]}
            pcbX="-3.85mm"
            pcbY="0.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin49"]}
            pcbX="-3.85mm"
            pcbY="0.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin50"]}
            pcbX="-3.85mm"
            pcbY="-0.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin51"]}
            pcbX="-3.85mm"
            pcbY="-0.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin52"]}
            pcbX="-3.85mm"
            pcbY="-1.0mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin53"]}
            pcbX="-3.85mm"
            pcbY="-1.4mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin54"]}
            pcbX="-3.85mm"
            pcbY="-1.8mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin55"]}
            pcbX="-3.85mm"
            pcbY="-2.2mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin56"]}
            pcbX="-3.85mm"
            pcbY="-2.6mm"
            width="1.5mm"
            height="0.27mm"
            shape="rect"
          />

          {/* Exposed thermal pad (GND) — 3.7mm×3.7mm per RP2040 Hardware Design Guide */}
          <smtpad
            portHints={["pin57"]}
            pcbX="0mm"
            pcbY="0mm"
            width="3.7mm"
            height="3.7mm"
            shape="rect"
          />

          <silkscreenpath
            route={[
              { x: -3.6, y: -3.6 },
              { x: 3.6, y: -3.6 },
              { x: 3.6, y: 3.6 },
              { x: -3.6, y: 3.6 },
              { x: -3.6, y: -3.6 },
            ]}
          />
        </footprint>
      }
      {...props}
    />
  )
}
