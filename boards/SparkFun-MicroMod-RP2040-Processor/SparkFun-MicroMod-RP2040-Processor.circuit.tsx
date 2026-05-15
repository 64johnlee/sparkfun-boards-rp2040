import { sel } from "@tscircuit/core"
import { MicroModEdge } from "./MicroModEdge"
import { RP2040 } from "./RP2040"
import { W25Q128JV } from "./W25Q128JV"

// SparkFun MicroMod RP2040 Processor Board (DEV-17720)
// 22.86mm × 22.86mm M.2 Key E form factor
// RP2040 dual-core ARM Cortex-M0+ with W25Q128JV 128Mbit QSPI flash

const selectors = {
  U1: sel.U1(RP2040),
  U2: sel.U2(W25Q128JV),
  J1: sel.J1(MicroModEdge),
  net: sel.net<
    | "VCC"
    | "GND"
    | "VREG_1V1"
    | "USB_D_PLUS"
    | "USB_D_MINUS"
    | "USB_DP_MCU"
    | "USB_DM_MCU"
    | "QSPI_SCLK"
    | "QSPI_CSn"
    | "QSPI_SD0"
    | "QSPI_SD1"
    | "QSPI_SD2"
    | "QSPI_SD3"
    | "XIN"
    | "XOUT"
    | "UART_TX"
    | "UART_RX"
    | "SPI_CIPO"
    | "SPI_COPI"
    | "SPI_SCK"
    | "SPI_CS"
    | "I2C_SDA"
    | "I2C_SCL"
    | "A0"
    | "A1"
    | "PWM0"
    | "PWM1"
    | "D0"
    | "D1"
    | "G0"
    | "G1"
    | "G2"
    | "G3"
    | "G4"
    | "G5"
    | "BOOT"
    | "RUN_NET"
  >(),
}

const MicroModRP2040 = () => (
  <board width="22.86mm" height="22.86mm" autorouter="auto-cloud">
    {/* RP2040 MCU */}
    <RP2040
      name="U1"
      pcbX={0}
      pcbY={4}
      connections={{
        // Power — 3.3V rail
        IOVDD: "net.VCC",
        IOVDD2: "net.VCC",
        USB_VDD: "net.VCC",
        ADC_AVDD: "net.VCC",
        VREG_VIN: "net.VCC",
        // Internal 1.1V from on-chip LDO feeds all DVDD pins
        VREG_VOUT: "net.VREG_1V1",
        DVDD1: "net.VREG_1V1",
        DVDD2: "net.VREG_1V1",
        DVDD3: "net.VREG_1V1",
        GND1: "net.GND",
        GND2: "net.GND",
        GND3: "net.GND",
        EP: "net.GND",
        TESTEN: "net.GND",
        // USB — private MCU-side nets; series resistors bridge to connector nets
        USB_DM: "net.USB_DM_MCU",
        USB_DP: "net.USB_DP_MCU",
        // QSPI flash
        QSPI_SCLK: "net.QSPI_SCLK",
        QSPI_CSn: "net.QSPI_CSn",
        QSPI_SD0: "net.QSPI_SD0",
        QSPI_SD1: "net.QSPI_SD1",
        QSPI_SD2: "net.QSPI_SD2",
        QSPI_SD3: "net.QSPI_SD3",
        // Crystal
        XIN: "net.XIN",
        XOUT: "net.XOUT",
        // Reset (active-low; pulled up via R_RUN; carrier drives low via J1.RESET_N)
        RUN: "net.RUN_NET",
        // UART main (GPIO0/1)
        GPIO0: "net.UART_TX",
        GPIO1: "net.UART_RX",
        // I2C (GPIO4/5)
        GPIO4: "net.I2C_SDA",
        GPIO5: "net.I2C_SCL",
        // SPI (GPIO16-19)
        GPIO16: "net.SPI_CIPO",
        GPIO17: "net.SPI_CS",
        GPIO18: "net.SPI_SCK",
        GPIO19: "net.SPI_COPI",
        // ADC (GPIO26/27)
        GPIO26: "net.A0",
        GPIO27: "net.A1",
        // PWM
        GPIO21: "net.PWM0",
        GPIO22: "net.PWM1",
        // Digital GPIO exposed to carrier
        GPIO6: "net.D0",
        GPIO7: "net.D1",
        GPIO8: "net.G0",
        GPIO9: "net.G1",
        GPIO10: "net.G2",
        GPIO11: "net.G3",
        GPIO12: "net.G4",
        GPIO13: "net.G5",
        // BOOT button (pull-up on GPIO23; press grounds it for USB bootloader entry)
        GPIO23: "net.BOOT",
      }}
    />

    {/* W25Q128JV 128Mbit QSPI Flash
        DO = IO1 → QSPI_SD1  (RP2040 SD1 is the IO1 / MISO-in-SPI lane)
        DI = IO0 → QSPI_SD0  (RP2040 SD0 is the IO0 / MOSI-in-SPI lane) */}
    <W25Q128JV
      name="U2"
      pcbX={-6}
      pcbY={-4}
      connections={{
        CS_N: "net.QSPI_CSn",
        DO: "net.QSPI_SD1",
        WP_N: "net.QSPI_SD2",
        GND: "net.GND",
        DI: "net.QSPI_SD0",
        CLK: "net.QSPI_SCLK",
        HOLD_N: "net.QSPI_SD3",
        VCC: "net.VCC",
      }}
    />

    {/* M.2 Key E MicroMod edge connector */}
    <MicroModEdge
      name="J1"
      pcbX={0}
      pcbY={-9}
      connections={{
        // Power — carrier supplies 3.3V; USB_VIN (5V raw) left unconnected
        P3V3: "net.VCC",
        P3V3_2: "net.VCC",
        // GND return path — all 25 GND contacts tied to board GND
        GND1: "net.GND",
        GND2: "net.GND",
        GND3: "net.GND",
        GND4: "net.GND",
        GND5: "net.GND",
        GND6: "net.GND",
        GND7: "net.GND",
        GND8: "net.GND",
        GND9: "net.GND",
        GND10: "net.GND",
        GND11: "net.GND",
        GND12: "net.GND",
        GND13: "net.GND",
        GND14: "net.GND",
        GND15: "net.GND",
        GND16: "net.GND",
        GND17: "net.GND",
        GND18: "net.GND",
        GND19: "net.GND",
        GND20: "net.GND",
        GND21: "net.GND",
        GND22: "net.GND",
        GND23: "net.GND",
        GND24: "net.GND",
        GND25: "net.GND",
        // USB differential pair (connector side of series resistors)
        USB_D_MINUS: "net.USB_D_MINUS",
        USB_D_PLUS: "net.USB_D_PLUS",
        // Reset from carrier
        RESET_N: "net.RUN_NET",
        // UART
        TX_OUT: "net.UART_TX",
        RX_IN: "net.UART_RX",
        // SPI
        SPI_CS: "net.SPI_CS",
        SPI_SCK: "net.SPI_SCK",
        SPI_COPI: "net.SPI_COPI",
        SPI_CIPO: "net.SPI_CIPO",
        // I2C
        I2C_SDA: "net.I2C_SDA",
        I2C_SCL: "net.I2C_SCL",
        // Analog
        A0: "net.A0",
        A1: "net.A1",
        // PWM
        PWM0: "net.PWM0",
        PWM1: "net.PWM1",
        // Digital
        D0: "net.D0",
        D1: "net.D1",
        G0: "net.G0",
        G1: "net.G1",
        G2: "net.G2",
        G3: "net.G3",
        G4: "net.G4",
        G5: "net.G5",
      }}
    />

    {/* 12 MHz crystal for USB PLL reference */}
    <crystal
      name="Y1"
      frequency="12000000"
      loadCapacitance="12pF"
      footprint="crystal_3225_2pin"
      pcbX={6}
      pcbY={-4}
      connections={{
        pin1: "net.XIN",
        pin2: "net.XOUT",
      }}
    />

    {/* Crystal load capacitors — 18pF gives CL_eff = 18/2 + ~3pF_stray ≈ 12pF */}
    <capacitor
      name="C_XIN"
      capacitance="18pF"
      footprint="cap0402"
      pcbX={7.5}
      pcbY={-3.5}
      connections={{ pin1: "net.XIN", pin2: "net.GND" }}
    />
    <capacitor
      name="C_XOUT"
      capacitance="18pF"
      footprint="cap0402"
      pcbX={7.5}
      pcbY={-4.5}
      connections={{ pin1: "net.XOUT", pin2: "net.GND" }}
    />

    {/* VCC bulk decoupling */}
    <capacitor
      name="C1"
      capacitance="100nF"
      footprint="cap0402"
      pcbX={1}
      pcbY={7.5}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />
    <capacitor
      name="C2"
      capacitance="100nF"
      footprint="cap0402"
      pcbX={2}
      pcbY={7.5}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />
    <capacitor
      name="C3"
      capacitance="10uF"
      footprint="cap0603"
      pcbX={3.5}
      pcbY={7.5}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />

    {/* DVDD 1.1V decoupling */}
    <capacitor
      name="C4"
      capacitance="100nF"
      footprint="cap0402"
      pcbX={-1}
      pcbY={7.5}
      connections={{ pin1: "net.VREG_1V1", pin2: "net.GND" }}
    />
    <capacitor
      name="C5"
      capacitance="1uF"
      footprint="cap0402"
      pcbX={-2}
      pcbY={7.5}
      connections={{ pin1: "net.VREG_1V1", pin2: "net.GND" }}
    />

    {/* USB D+/D- 27Ω series resistors for impedance matching
        pin1 = connector side (net.USB_D_*), pin2 = MCU side (net.USB_*_MCU) */}
    <resistor
      name="R_USB_DP"
      resistance="27"
      footprint="0402"
      pcbX={4}
      pcbY={4.5}
      connections={{ pin1: "net.USB_D_PLUS", pin2: "net.USB_DP_MCU" }}
    />
    <resistor
      name="R_USB_DM"
      resistance="27"
      footprint="0402"
      pcbX={4}
      pcbY={3.5}
      connections={{ pin1: "net.USB_D_MINUS", pin2: "net.USB_DM_MCU" }}
    />

    {/* RUN pull-up 10kΩ — holds RP2040 in run state; carrier can assert RESET_N */}
    <resistor
      name="R_RUN"
      resistance="10000"
      footprint="0402"
      pcbX={-4}
      pcbY={7.5}
      connections={{ pin1: "net.VCC", pin2: "net.RUN_NET" }}
    />

    {/* BOOT button — 10kΩ pull-up + tactile switch to GND
        Hold SW_BOOT during power-up to enter RP2040 USB bootloader */}
    <resistor
      name="R_BOOT"
      resistance="10000"
      footprint="0402"
      pcbX={-5.5}
      pcbY={7.5}
      connections={{ pin1: "net.VCC", pin2: "net.BOOT" }}
    />
    <pushbutton
      name="SW_BOOT"
      footprint="button_6mm"
      pcbX={-7}
      pcbY={6}
      connections={{ pin1: "net.BOOT", pin2: "net.GND" }}
    />

    {/* Flash VCC decoupling */}
    <capacitor
      name="C_FLASH"
      capacitance="100nF"
      footprint="cap0402"
      pcbX={-6}
      pcbY={-2}
      connections={{ pin1: "net.VCC", pin2: "net.GND" }}
    />
  </board>
)

export default MicroModRP2040
