import type { ChipProps } from "@tscircuit/props"

// SparkFun MicroMod M.2 Key E 75-pin edge connector
// Signal names follow MicroMod Interface Specification v1.0
// Note: JS objects cannot have duplicate keys, so the second instances of
// SDIO_DATA3/SDIO_DATA2 (which appear on both M.2 rows) are suffixed "_2".
// Note: 25 GND contacts are named GND1-GND25 to avoid duplicate-key
// net-resolution failure (following the FT232RL pattern in this repo).
const pinLabels = {
  pin1: ["GND1"],
  pin2: ["GND2"],
  pin3: ["BATT_VIN"],
  pin4: ["RESET_N"],
  pin5: ["GND3"],
  pin6: ["USB_VIN"],
  pin7: ["GND4"],
  pin8: ["P3V3"],
  pin9: ["GND5"],
  pin10: ["USB_D_MINUS"],
  pin11: ["GND6"],
  pin12: ["USB_D_PLUS"],
  pin13: ["GND7"],
  pin14: ["VBAT_VLD"],
  pin15: ["GND8"],
  pin16: ["P3V3_2"],
  pin17: ["PWM0"],
  pin18: ["TX_OUT"],
  pin19: ["PWM1"],
  pin20: ["RX_IN"],
  pin21: ["AUX_RTS"],
  pin22: ["AUX_TX"],
  pin23: ["AUX_CTS"],
  pin24: ["AUX_RX"],
  pin25: ["SDIO_DATA3"],
  pin26: ["SDIO_DATA3_2"],
  pin27: ["SDIO_DATA2"],
  pin28: ["SDIO_DATA2_2"],
  pin29: ["SDIO_DATA1"],
  pin30: ["GND9"],
  pin31: ["SDIO_DATA0"],
  pin32: ["SDIO_CLK"],
  pin33: ["SDIO_CMD"],
  pin34: ["SPI_CS"],
  pin35: ["GND10"],
  pin36: ["SPI_SCK"],
  pin37: ["GND11"],
  pin38: ["SPI_COPI"],
  pin39: ["GND12"],
  pin40: ["SPI_CIPO"],
  pin41: ["GND13"],
  pin42: ["I2C_SDA"],
  pin43: ["GND14"],
  pin44: ["I2C_SCL"],
  pin45: ["GND15"],
  pin46: ["I2C_INT"],
  pin47: ["GND16"],
  pin48: ["AUD_BCLK"],
  pin49: ["AUD_LRCLK"],
  pin50: ["AUD_OUT"],
  pin51: ["AUD_IN"],
  pin52: ["GND17"],
  pin53: ["A0"],
  pin54: ["GND18"],
  pin55: ["A1"],
  pin56: ["GND19"],
  pin57: ["D0"],
  pin58: ["GND20"],
  pin59: ["D1"],
  pin60: ["GND21"],
  pin61: ["G0"],
  pin62: ["GND22"],
  pin63: ["G1"],
  pin64: ["GND23"],
  pin65: ["G2"],
  pin66: ["GND24"],
  pin67: ["G3"],
  pin68: ["GND25"],
  pin69: ["G4"],
  pin70: ["G5"],
  pin71: ["G6"],
  pin72: ["G7"],
  pin73: ["G8"],
  pin74: ["G9"],
  pin75: ["G10"],
} as const

export const MicroModEdge = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      manufacturerPartNumber="MicroMod-M2-Key-E-75"
      footprint={
        <footprint>
          {/* Bottom row: odd pins 1,3,5,... at y=-1.0mm, 0.5mm pitch */}
          <smtpad
            portHints={["pin1"]}
            pcbX="-9.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin3"]}
            pcbX="-8.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin5"]}
            pcbX="-8.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin7"]}
            pcbX="-7.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin9"]}
            pcbX="-7.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin11"]}
            pcbX="-6.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin13"]}
            pcbX="-6.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin15"]}
            pcbX="-5.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin17"]}
            pcbX="-5.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin19"]}
            pcbX="-4.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin21"]}
            pcbX="-4.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin23"]}
            pcbX="-3.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin25"]}
            pcbX="-3.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin27"]}
            pcbX="-2.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin29"]}
            pcbX="-2.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin31"]}
            pcbX="-1.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin33"]}
            pcbX="-1.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin35"]}
            pcbX="-0.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin37"]}
            pcbX="-0.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin39"]}
            pcbX="0.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin41"]}
            pcbX="0.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin43"]}
            pcbX="1.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin45"]}
            pcbX="1.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin47"]}
            pcbX="2.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin49"]}
            pcbX="2.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin51"]}
            pcbX="3.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin53"]}
            pcbX="3.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin55"]}
            pcbX="4.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin57"]}
            pcbX="4.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin59"]}
            pcbX="5.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin61"]}
            pcbX="5.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin63"]}
            pcbX="6.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin65"]}
            pcbX="6.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin67"]}
            pcbX="7.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin69"]}
            pcbX="7.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin71"]}
            pcbX="8.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin73"]}
            pcbX="8.75mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin75"]}
            pcbX="9.25mm"
            pcbY="-1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />

          {/* Top row: even pins 2,4,6,... at y=+1.0mm, offset +0.25mm from bottom row */}
          <smtpad
            portHints={["pin2"]}
            pcbX="-9.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin4"]}
            pcbX="-8.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin6"]}
            pcbX="-8.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin8"]}
            pcbX="-7.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin10"]}
            pcbX="-7.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin12"]}
            pcbX="-6.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin14"]}
            pcbX="-6.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin16"]}
            pcbX="-5.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin18"]}
            pcbX="-5.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin20"]}
            pcbX="-4.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin22"]}
            pcbX="-4.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin24"]}
            pcbX="-3.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin26"]}
            pcbX="-3.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin28"]}
            pcbX="-2.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin30"]}
            pcbX="-2.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin32"]}
            pcbX="-1.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin34"]}
            pcbX="-1.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin36"]}
            pcbX="-0.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin38"]}
            pcbX="0.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin40"]}
            pcbX="0.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin42"]}
            pcbX="1.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin44"]}
            pcbX="1.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin46"]}
            pcbX="2.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin48"]}
            pcbX="2.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin50"]}
            pcbX="3.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin52"]}
            pcbX="3.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin54"]}
            pcbX="4.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin56"]}
            pcbX="4.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin58"]}
            pcbX="5.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin60"]}
            pcbX="5.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin62"]}
            pcbX="6.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin64"]}
            pcbX="6.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin66"]}
            pcbX="7.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin68"]}
            pcbX="7.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin70"]}
            pcbX="8.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin72"]}
            pcbX="8.5mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin74"]}
            pcbX="9.0mm"
            pcbY="1.0mm"
            width="0.35mm"
            height="1.6mm"
            shape="rect"
          />

          {/* Outline with Key E notch between pins 8/10 at approx x=-8.0mm */}
          <silkscreenpath
            route={[
              { x: -11.43, y: -2.2 },
              { x: -8.25, y: -2.2 },
              { x: -8.25, y: -1.8 },
              { x: -7.75, y: -1.8 },
              { x: -7.75, y: -2.2 },
              { x: 11.43, y: -2.2 },
              { x: 11.43, y: 2.2 },
              { x: -11.43, y: 2.2 },
              { x: -11.43, y: -2.2 },
            ]}
          />
        </footprint>
      }
      {...props}
    />
  )
}
