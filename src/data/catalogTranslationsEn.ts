export interface ProductTranslation {
  name: string;
  specs: [string, string, string];
}

export const PRODUCTS_EN: Record<string, ProductTranslation> = {
  // ===================== PAGE 4: PRESSURE GAUGES =====================
  'p04-01': {
    name: 'DM10L 0.1% Reference Digital Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 1000 bar · 5-digit backlit LCD display',
      'Accuracy Class: 0.1% FS · Peak, Zero, and unit conversion',
      'Connection & Protection: G1/2" stainless steel · IP65 housing',
    ],
  },
  'p04-02': {
    name: 'DM 05L 0.05% Precision Reference Gauge',
    specs: [
      'Measuring Range: -1 ... 700 bar · RS232/USB PC data transfer',
      'Accuracy Class: 0.05% FS · Calibration laboratory reference class',
      'Features: Temperature-compensated sensor · Built-in data logging',
    ],
  },
  'p04-03': {
    name: 'Lab DMM2 0.05% Precision Reference Gauge',
    specs: [
      'Measuring Range: -1 ... 1000 bar (by model) · 6-digit high resolution',
      'Accuracy Class: 0.05% FS · Integrated temperature indicator',
      'Origin & Kit: Made in Italy · Rechargeable battery & calibration cert.',
    ],
  },
  'p04-04': {
    name: 'DM40 0.4% Digital Pressure Gauge',
    specs: [
      'Measuring Range: 0 ... 600 bar · Selectable Bar/PSI/MPa/kPa',
      'Accuracy Class: 0.4% FS · 4-digit high-contrast LCD display',
      'Housing: 304 stainless steel wetted parts · Shock-absorbing boot',
    ],
  },
  'p04-05': {
    name: 'DK28 Digital Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 600 bar · Live, Min and Max value tracking',
      'Accuracy Class: 0.5% FS · Zero and Peak reset functions',
      'Power & Thread: Long-life battery · G1/4" or G1/2" connection',
    ],
  },
  'p04-06': {
    name: 'LDM 80 Digital Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 1000 bar · Built-in data logger',
      'Accuracy Class: 0.1% / 0.2% FS · USB interface for reporting',
      'Application: Field testing, hydrostatic pressure & calibration checks',
    ],
  },
  'p04-07': {
    name: 'LEO 3 Digital Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 1000 bar · 4...20 mA analog output + RS485',
      'Accuracy Class: 0.1% FS · Dual-line pressure and Min/Max display',
      'Protection & Origin: Swiss made · IP65 stainless steel housing',
    ],
  },
  'p04-08': {
    name: 'Dual Independent Relay Digital Pressure Gauge',
    specs: [
      'Output & Control: 2 independent programmable relays + 4...20 mA',
      'Supply: 24 VDC / 220 VAC options · Adjustable hysteresis alarm',
      'Housing: Ø100 mm stainless case · Pump and compressor automation',
    ],
  },
  'p04-09': {
    name: 'Digital Pressure Gauge 0.5% FS',
    specs: [
      'Measuring Range: -1 ... 400 bar · Programmable switching output',
      'Accuracy Class: 0.5% FS · High-visibility LED display',
      'Application: Hydraulic units, pneumatic lines & machine building',
    ],
  },

  // ===================== PAGE 5: PRESSURE MEASUREMENT INSTRUMENTS =====================
  'p05-01': {
    name: 'Diaphragm / Contact Pressure Gauge',
    specs: [
      'Measuring Range: 0 ... 40 bar (mbar options) · EN 837-3 compliant',
      'Material & Contact: AISI 316L stainless diaphragm · Single/double contact',
      'Application: Viscous, corrosive and particle-laden process media',
    ],
  },
  'p05-02': {
    name: 'All-Stainless Glycerin-Filled / Dry Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 1000 bar · Ø63, Ø100, Ø160 mm dial sizes',
      'Accuracy Class: Cl 1.0 / Cl 1.6 · Vibration-damping glycerin fill option',
      'Material: Complete AISI 304/316 stainless steel · IP65 protection',
    ],
  },
  'p05-03': {
    name: 'Natural Gas Pressure Gauge (mbar)',
    specs: [
      'Measuring Range: 0 ... 60 / 160 / 600 mbar · Precision capsule mechanism',
      'Standard: EN 837-3 · Accuracy Class Cl 1.6 · Zero adjustment screw',
      'Application: Gas regulator stations, burners & low-pressure gas lines',
    ],
  },
  'p05-04': {
    name: 'Pressure Gauge',
    specs: [
      'Measuring Range: -1 ... 600 bar / PSI dual scale · EN 837-1 compliant',
      'Case & Mount: Brass internals, Ø63/Ø100 case · Bottom or back G1/4"-G1/2"',
      'Application: General industrial piping, water, air and HVAC systems',
    ],
  },
  'p05-05': {
    name: 'PS41 Pressure Switches & PS82 Vacuum Switches',
    specs: [
      'Setting Range: Vacuum (-0.9...-0.1 bar) and Pressure (0.2...400 bar)',
      'Contact Type: NO / NC / SPDT · Adjustable switching setpoint',
      'Protection & Entry: IP65 DIN 43650 connector or flying lead cable',
    ],
  },
  'p05-06': {
    name: 'Barometric Pressure Transmitter with Display',
    specs: [
      'Measuring Range: 600 ... 1100 hPa (mbar) absolute atmospheric pressure',
      'Output Signal: 0...10 V or 4...20 mA · Backlit LCD display',
      'Protection & Use: IP65 outdoor enclosure · HVAC and meteorology',
    ],
  },
  'p05-07': {
    name: 'Differential Pressure Transmitter',
    specs: [
      'Measuring Range: ±25 Pa ... 10,000 Pa selectable multi-scale',
      'Output Signal: 4...20 mA / 0...10 V / RS485 Modbus options',
      'Application: Cleanrooms, operating rooms, filter & duct monitoring',
    ],
  },
  'p05-08': {
    name: 'Magnehelic Differential Pressure Gauge',
    specs: [
      'Measuring Range: Wide scale options from 0...60 Pa to 0...30 kPa',
      'Accuracy: 2% full scale · Frictionless magnetic pointer movement',
      'Application: HVAC air ducts, HEPA filter checks and cleanrooms',
    ],
  },

  // ===================== PAGE 6: PRESSURE MEASUREMENT INSTRUMENTS =====================
  'p06-01': {
    name: 'Flush Diaphragm Pressure Transmitter',
    specs: [
      'Measuring Range: 0 ... 400 bar · Non-clogging flush diaphragm',
      'Output & Accuracy: 4...20 mA / 0...10 V · 0.5% FS accuracy',
      'Application: Food, pharma, cement, paint & high-viscosity media',
    ],
  },
  'p06-02': {
    name: 'Pressure Transmitter with Display',
    specs: [
      'Measuring Range: -1 ... 600 bar · 330° rotatable LED display head',
      'Output Signal: 4...20 mA + 2 PNP/NPN switching outputs',
      'Protection & Plug: IP67 housing · Industrial M12 connector design',
    ],
  },
  'p06-03': {
    name: 'M12 Connector Pressure Transmitter',
    specs: [
      'Measuring Range: -1 ... 600 bar · Piezoresistive ceramic/stainless sensor',
      'Output Signal: 4...20 mA (2-wire) or 0...10 V (3-wire)',
      'Protection: IP67 M12x1 plug connection · Compact stainless body',
    ],
  },
  'p06-04': {
    name: 'Pressure Transmitter Cooling Elements',
    specs: [
      'Operating Temp.: Reduces high process temperatures up to 300 °C',
      'Material: AISI 316L stainless steel finned cooling element',
      'Connection: G1/2" female/male · Ideal for steam & thermal oil lines',
    ],
  },
  'p06-05': {
    name: 'Hygienic & Food-Grade Pressure Gauge',
    specs: [
      'Connection: Tri-Clamp, DIN 11851 dairy union & hygienic flush diaphragm',
      'Range & Accuracy: -1 ... 40 bar · 0.5% FS digital hygienic display',
      'Standard: CIP/SIP cleanable · Dairy, beverage & pharma processes',
    ],
  },
  'p06-06': {
    name: 'Explosion-Proof IP67 Industrial Transmitter',
    specs: [
      'Approval & Rating: Ex d IIC T6 explosion-proof · IP67 aluminum housing',
      'Output & Protocol: 4...20 mA + HART communication · 0.075% accuracy',
      'Application: Petrochemical, refinery, natural gas & hazardous zones',
    ],
  },
  'p06-07': {
    name: 'Compressor & HVAC Pressure Transmitter',
    specs: [
      'Measuring Range: 0 ... 45 bar · Compatible with R410A, R134a, R32 refrigerants',
      'Output & Port: 4...20 mA / 0.5...4.5 V · 7/16"-20 UNF or G1/4" port',
      'Endurance: -40 ... +125 °C ambient · High vibration & shock resistance',
    ],
  },
  'p06-08': {
    name: 'Compact Pressure Transmitter with LED Display',
    specs: [
      'Measuring Range: 0 ... 400 bar · High-brightness 4-digit LED readout',
      'Output Signal: 4...20 mA analog + dual adjustable relay/PNP outputs',
      'Housing: IP67 sealed stainless steel · Easy cabled installation',
    ],
  },
  'p06-09': {
    name: 'Wireless Digital Pressure Gauge',
    specs: [
      'Connectivity: Wireless LoRa / NB-IoT / 4G remote pressure monitoring',
      'Measuring Range: -1 ... 600 bar · Internal battery for long field life',
      'Application: Municipal water networks, pipelines & remote pump stations',
    ],
  },

  // ===================== PAGE 7: WERTH CALIBRATOR FAMILY =====================
  'p07-01': {
    name: 'WBP Series 0...700 Bar Pressure Calibrators',
    specs: [
      'Pressure Generation: Pneumatic (-0.95...60 bar) & Hydraulic (0...700 bar)',
      'Accuracy: Full compatibility with 0.05% / 0.1% FS digital reference gauges',
      'Features: Fine-adjust vernier handwheel, clear oil reservoir & dual ports',
    ],
  },
  'p07-02': {
    name: 'Benchtop High-Pressure Calibrator',
    specs: [
      'Pressure Range: 0 ... 1000 / 2500 bar hydraulic high-pressure generation',
      'Mechanism: 3-arm ergonomic high-torque screw hand press',
      'Application: Calibration laboratories & high-pressure sensor testing',
    ],
  },
  'p07-03': {
    name: 'Benchtop Pressure Calibrator',
    specs: [
      'Pressure Range: -0.9 ... 40 bar pneumatic or 0 ... 700 bar hydraulic',
      'Control: Precision volume control valve for millibar resolution',
      'Connection: Quick-coupler dual ports for reference & unit under test',
    ],
  },
  'p07-04': {
    name: 'LPP 700 Hydraulic Pressure Calibrator',
    specs: [
      'Pressure Range: 0 ... 700 / 1000 bar portable hydraulic pump',
      'Advantage: Tripod stand for stable field and laboratory operation',
      'Media: Clean calibration with hydraulic oil or distilled water',
    ],
  },
  'p07-05': {
    name: 'Benchtop Low-Pressure Calibrator',
    specs: [
      'Pressure Range: -0.85 ... +2.5 bar (millibar-resolution generation)',
      'Fine Tuning: Micrometric piston adjuster for ultra-stable low pressure',
      'Application: Differential transmitters, capsule gauges & HVAC testing',
    ],
  },
  'p07-06': {
    name: 'Handheld Pneumatic Pressure Calibrator',
    specs: [
      'Pressure Range: -0.95 ... +40 / +60 bar vacuum & positive pressure',
      'Portability: Lightweight aluminum body · Fine adjust & bleed valve',
      'Kit: Ready for field service with test hose, adapters & carrying case',
    ],
  },
  'p07-07': {
    name: 'Pressure Test Pump',
    specs: [
      'Pressure Range: -0.85 ... +25 bar / +40 bar compact hand pump',
      'Features: Vacuum-to-pressure switch & precision fine-adjust screw',
      'Application: On-site verification of gauges, switches & transmitters',
    ],
  },

  // ===================== PAGE 8: GAS ALARM SYSTEMS =====================
  'p08-01': {
    name: 'Multi-Channel Gas Alarm Control System',
    specs: [
      'Capacity: 1-4-8-16 channel central control panel with field detectors',
      'Output & Bus: RS485 Modbus / 4...20 mA · Horn/strobe & shut-off relay',
      'Application: Boiler rooms, garages, chemical plants & commercial kitchens',
    ],
  },
  'p08-02': {
    name: 'Gas Detector Control Panel',
    specs: [
      'Inputs: 1–4 channels accepting 4...20 mA or mV bridge gas sensors',
      'Alarm Levels: Dual-stage (Low / High) programmable alarm & fault relays',
      'Display: Real-time gas concentration and per-channel status LEDs',
    ],
  },
  'p08-03': {
    name: 'Ex-Proof Fixed Gas Detector (CH4, O2, CO, H2S, H2, CO2)',
    specs: [
      'Certification: ATEX Ex d IIC T6 hazardous-area rating · IP66 aluminum',
      'Output & Display: 4...20 mA + RS485 + 2 relays · Remote-controlled LED',
      'Detection: Combustible (%LEL), toxic (ppm) & oxygen (%Vol) gases',
    ],
  },
  'p08-04': {
    name: 'Four-Channel Gas Control Panel',
    specs: [
      'Channels: 4 independent 4...20 mA / RS485 gas detector inputs',
      'Relay Outputs: Common alarm, fault & external siren/solenoid valve drive',
      'Power: 220 VAC mains input · Internal battery backup support',
    ],
  },

  // ===================== PAGE 9: GAS MEASUREMENT INSTRUMENTS =====================
  'p09-01': {
    name: 'T4 Portable Multi-Gas Detector (H2S, CO, O2, LEL)',
    specs: [
      'Gases: 4-in-1 simultaneous monitoring of O2, CO, H2S and LEL/CH4',
      'Battery & Rating: Up to 18 h runtime · IP65/IP67 · ATEX Zone 1 certified',
      'Safety: TWA/STEL alarms, 95 dB sounder & single-button operation',
    ],
  },
  'p09-02': {
    name: 'SGD Clip Single-Gas Detector (O2, H2S, CO)',
    specs: [
      'Service Life: 2-year maintenance-free (no charging or calibration needed)',
      'Rating & Weight: IP66/67 ingress protection · 85 g clip-on wearable body',
      'Alarm: High-brightness LED, vibration & 90 dB audible personal alert',
    ],
  },
  'p09-03': {
    name: 'Gas-Pro IR / Triple Plus+ (Oil & Gas Industry)',
    specs: [
      'Sensor Tech.: IR (infrared) CH4 sensor operating even in inert atmospheres',
      'Capacity: Simultaneous detection of up to 5 gases · Optional pump',
      'Application: Confined spaces, refineries, tankers & shipyard operations',
    ],
  },
  'p09-04': {
    name: 'Detective+ Transportable Area Gas Detector',
    specs: [
      'Networking: Wireless link connects up to 25 units for perimeter safety',
      'Alarm: Powerful 104 dB siren & 360° high-intensity flashing strobe',
      'Application: Refinery turnarounds, excavations & temporary site safety',
    ],
  },
  'p09-05': {
    name: 'XgardIQ Fixed Gas Detector',
    specs: [
      'Smart Sensor: Hot-swappable pre-calibrated XgardIQ sensor cartridge',
      'Output & Screen: 4...20 mA, HART, RS485 Modbus · High-contrast OLED',
      'Certification: SIL2 & ATEX/IECEx Ex d / Ex ia explosion protection',
    ],
  },
  'p09-06': {
    name: 'SMART3G-C2 Fixed Gas Detector',
    specs: [
      'Sensor Options: Catalytic, infrared (IR) or electrochemical cells',
      'Outputs: 4...20 mA analog, RS485 & optional 3-relay output board',
      'Housing: IP65 die-cast aluminum · ATEX Zone 1 and Zone 2 compliant',
    ],
  },
  'p09-07': {
    name: 'Sprint Pro Flue Gas Analyzer',
    specs: [
      'Parameters: O2, CO, CO2 (calculated), NO/NOx and flue temperature',
      'Features: Color graphic display, water trap filter & combustion efficiency',
      'Connectivity: Bluetooth & USB export · Boiler, burner & heating service',
    ],
  },
  'p09-08': {
    name: 'AGM 55 Combustible Gas Leak Detector',
    specs: [
      'Sensitivity: Rapid response from 10 ppm for methane, propane & natural gas',
      'Design: Flexible gooseneck probe for tight, hard-to-reach pipe fittings',
      'Feedback: Audible tick rate & multicolor LED bar proportional to gas level',
    ],
  },
  'p09-09': {
    name: 'Laser Methane Smart Detector',
    specs: [
      'Range: 0.5 m ... 30 m (up to 100 m w/ reflector) remote non-contact scan',
      'Measurement: 1 ... 50,000 ppm·m · Selective exclusively to methane gas',
      'Application: Natural gas pipelines, river crossings & high-pressure sites',
    ],
  },

  // ===================== PAGE 10: GAS MEASUREMENT SYSTEMS =====================
  'p10-01': {
    name: 'Pumped Combustible Gas Detector (CH4)',
    specs: [
      'Measuring Range: 0...1000 ppm / 100% LEL semiconductor/catalytic sensor',
      'Probe: Flexible stainless gooseneck sampling probe for pinpoint leaks',
      'Kit: Aluminum carrying case, charger & integrated suction pump',
    ],
  },
  'p10-02': {
    name: 'Sky3000 Pumped Portable Gas Detector (O2, CO, H2S, CH4)',
    specs: [
      'Sampling: Strong built-in pump reaches shafts/tanks up to 20 m deep',
      'Display & Log: 2.4" color graphic LCD · 100,000-point data memory',
      'Safety: IP66 rating, Man-Down alarm & calibration accessory case',
    ],
  },
  'p10-03': {
    name: 'Pumped Multi-Gas Detector (O2, CO, H2S, CH4/LEL)',
    specs: [
      'Configuration: Customizable sensor bays for 1 to 4 simultaneous gases',
      'Pump Flow: Constant-flow micro pump with automatic blockage warning',
      'Approval: ATEX Ex ib IIC T4 Gb · Direct USB data export',
    ],
  },
  'p10-04': {
    name: 'Gas Alarm Control Panel',
    specs: [
      'Inputs: Fully compatible with 4...20 mA or RS485 Modbus field detectors',
      'Display & Relay: Digital concentration readout & programmable relays',
      'Enclosure: Wall-mounted IP65 industrial panel with audible/visual alerts',
    ],
  },
  'p10-05': {
    name: 'Micmeta-R4 Wand-Type Gas Leak Detector',
    specs: [
      'Application: Rapid combustible gas leak screening in confined spaces',
      'Indicators: Multi-step LED signal scale with variable audible tone',
      'Design: Ergonomic pocket-clip body with protective carrying pouch',
    ],
  },
  'p10-06': {
    name: 'Micmeta-R4 Portable Gas Detector (O2, CO, H2S, CH4/LEL)',
    specs: [
      'Detection: Diffusion monitoring of 4 core safety gases (O2, CO, H2S, LEL)',
      'Protection: IP65 shock-absorbing rubberized housing · Alligator clip',
      'Alarm: Audible, visual & vibrating TWA/STEL exposure limit alerts',
    ],
  },
  'p10-07': {
    name: 'Multi-Gas Analyzer (CO, NO, NO2, H2S, SO2, O3, VOC)',
    specs: [
      'Capacity: Analyzes up to 6 gases simultaneously · NDIR, PID & EC sensors',
      'Display & Log: Large color TFT, live trend chart & USB/SD recording',
      'Application: Environmental emissions, industrial hygiene & treatment plants',
    ],
  },
  'p10-08': {
    name: 'Sky3000-Sp (CH4 / Combustible) Gas Detector',
    specs: [
      'Sampling Probe: 60 cm flexible stainless steel gooseneck probe',
      'Ranges: Selectable ppm, %LEL and %Vol methane measurement scales',
      'Advantage: Integrated pump, fast response (<15 s) & data logging',
    ],
  },
  'p10-09': {
    name: 'YT-98H Multi-Gas Fixed Detector',
    specs: [
      'Built-in Alert: Integrated explosion-proof audible siren & strobe light',
      'Output & Control: 4...20 mA, RS485, relay · IR remote calibration',
      'Housing: IP66 die-cast aluminum · Single- or multi-gas configuration',
    ],
  },
  'p10-10': {
    name: 'Gasman Single-Gas Detector',
    specs: [
      'Gas Options: O2, CO, H2S, NH3, Cl2, SO2, NO2, H2, PH3 and LEL variants',
      'Durability: Impact-resistant polycarbonate shell · IP65/IP67 protection',
      'Alert: 95 dB alarm, bright red/blue LEDs & strong vibration',
    ],
  },
  'p10-11': {
    name: 'Single-Gas Clip-On Detector',
    specs: [
      'Gas Options: Dedicated H2S, CO, O2, NH3 or CH4 personal monitoring',
      'Operation: Intuitive 2-button menu · Large backlit LCD screen',
      'Power & Rating: Long standby battery · IP66 industrial protection',
    ],
  },
  'p10-12': {
    name: 'Xgard Fixed Gas Detector',
    specs: [
      'Types: Flameproof Ex d or intrinsically safe Ex ia configurations',
      'Output Signal: 4...20 mA or mV bridge output · Simple sensor replacement',
      'Application: Industrial plants, water treatment & power stations',
    ],
  },

  // ===================== PAGE 11: TEMPERATURE MEASUREMENT INSTRUMENTS =====================
  'p11-01': {
    name: '2-Channel / 4-Channel Data Logging Thermometer',
    specs: [
      'Thermocouples: Types K, J, E, T · Wide range -200 ... +1370 °C',
      'Logging & Display: 2 or 4 simultaneous channels · SD card / USB logging',
      'Functions: T1-T2 differential, Min/Max/Avg, Hold & adjustable log interval',
    ],
  },
  'p11-02': {
    name: 'Wall / Duct Temperature & Humidity Transmitter',
    specs: [
      'Measuring Range: -40 ... +120 °C temperature · 0 ... 100% RH humidity',
      'Output Signal: 4...20 mA, 0...10 V or RS485 Modbus RTU options',
      'Mounting: Wall, duct & external stainless probe models · IP65 enclosure',
    ],
  },
  'p11-03': {
    name: 'P700 Ex (500-0700) Ex-Proof Thermometer',
    specs: [
      'Sensor Input: 4-wire Pt100 high-precision reference probe input',
      'Approval: ATEX Ex ib IIC T4 · Safe measurement in Zone 1 areas',
      'Accuracy: ±0.03 °C, 0.01 °C resolution · Calibration & process control',
    ],
  },
  'p11-04': {
    name: 'Thermocouple Temperature Calibrator',
    specs: [
      'Function: Measurement & simulation for TC (K, J, T, N, R, S, B) and mV',
      'Accuracy: ±0.02% of reading · Automatic cold junction compensation',
      'Application: Field instrument calibration, PLC verification & R&D',
    ],
  },
  'p11-05': {
    name: 'GL840 Multifunction Data Logger',
    specs: [
      'Channels: Isolated inputs expandable from 20 up to 200 channels',
      'Input Types: Thermocouple, RTD, voltage, humidity and pulse signals',
      'Connectivity: Ethernet, Wi-Fi, USB & 4 GB internal/SD memory',
    ],
  },
  'p11-06': {
    name: 'Head-Mounted Signal Transmitters',
    specs: [
      'Input: Universal RTD (Pt100/Pt1000) & Thermocouple (K, J, S, T, N)',
      'Output: 2-wire 4...20 mA (optional HART) · PC-programmable',
      'Mounting: Fits directly inside DIN Form B sensor connection heads',
    ],
  },
  'p11-07': {
    name: 'Thermocouple Cable Varieties',
    specs: [
      'Types: K, J, T, N, S, R compensating and extension cables',
      'Insulation: PVC, Silicone, PTFE & high-heat fiberglass/stainless braid',
      'Temp. Rating: -50 °C ... +450 °C · IEC 60584 color coded',
    ],
  },
  'p11-08': {
    name: 'Thermocouple Connector Varieties',
    specs: [
      'Models: Standard (round pin) & Mini (flat pin) male/female connectors',
      'Calibrations: K, J, T, E, N, R/S, U (Pt100) standard color coding',
      'Material: 200 °C standard or 650 °C high-temperature ceramic bodies',
    ],
  },

  // ===================== PAGE 12: TEMPERATURE MEASUREMENT INSTRUMENTS =====================
  'p12-01': {
    name: 'Quartz Temperature Calibration Bath',
    specs: [
      'Temperature Range: -40 ... +300 °C liquid bath · ±0.005 °C stability',
      'Chamber: Uniformly stirred bath for probes of varied lengths & diameters',
      'Application: Accredited calibration labs & glass thermometer standards',
    ],
  },
  'p12-02': {
    name: 'Temperature & Pressure Calibration Kit',
    specs: [
      'Contents: Dry-block calibrator, hand pump, reference gauge & Pt100 probe',
      'Portability: Complete kit housed in a rugged field service case',
      'Application: Rapid verification for marine, power & plant maintenance',
    ],
  },
  'p12-03': {
    name: 'LTC 100 Portable Multifunction Temperature Calibrator',
    specs: [
      'Function: RTD, Thermocouple, Ohm, mV & 4...20 mA source/measure',
      'Display: Large backlit screen showing simultaneous input & output',
      'Features: 24 VDC loop power & automated step/ramp testing',
    ],
  },
  'p12-04': {
    name: 'Type K Thermocouple',
    specs: [
      'Temperature Range: -50 ... +1100 °C · NiCr-Ni (Type K) element',
      'Sheath: AISI 310/316 stainless steel or Inconel 600 mineral-insulated',
      'Termination: Custom lengths/diameters with flexible lead cable',
    ],
  },
  'p12-05': {
    name: 'Head-Type Industrial Thermocouples',
    specs: [
      'Head & Sheath: Aluminum DIN B head · Stainless or ceramic thermowell',
      'Sensor Type: K, J, S, B, R thermocouple or Pt100 · Optional 4...20 mA',
      'Application: Industrial furnaces, melting pots, boilers & reactors',
    ],
  },
  'p12-06': {
    name: 'Reference Resistance Thermometer Pt100',
    specs: [
      'Temperature Range: -200 ... +660 °C (ITS-90 calibrated SPRT / secondary)',
      'Stability: Ultra-low drift rate · 4 mm / 6 mm OD stainless sheath',
      'Application: High-accuracy reference for dry-blocks & liquid baths',
    ],
  },
  'p12-07': {
    name: 'KET Calibration Baths (-40...300 °C) & KT Dry-Blocks (-30...1200 °C)',
    specs: [
      'Wide Range: KET liquid bath (-40...300 °C) & KT dry-block (-30...1200 °C)',
      'Control: Color touchscreen, ±0.01 °C stability & fast ramp rates',
      'Accessories: Multi-hole inserts, reference input & flight transport case',
    ],
  },

  // ===================== PAGE 13: TEMPERATURE MEASUREMENT INSTRUMENTS =====================
  'p13-01': {
    name: 'KlimaLogg Pro Temp. & Humidity Data Logger',
    specs: [
      'Capacity: Supports up to 8 wireless sensors · 50,000 data records',
      'Range: 0 ... +50 °C (ext. -40...+60 °C) · 1 ... 99% RH humidity',
      'Connectivity: USB receiver for PC export & audible/visual alarms',
    ],
  },
  'p13-02': {
    name: 'Wireless Weather Station',
    specs: [
      'Measurements: Indoor/outdoor temp., humidity, barometer & forecast',
      'Transmission: 868 MHz wireless outdoor sensor · 100 m open-field range',
      'Features: Min/Max memory, radio-controlled clock & wall/desk stand',
    ],
  },
  'p13-03': {
    name: 'Thermo-Hygrometer',
    specs: [
      'Measuring Range: -10 ... +60 °C temperature · 20 ... 95% RH humidity',
      'Display: Large high-contrast dual-line digital LCD readout',
      'Application: Offices, warehouses, pharmacies & lab ambient monitoring',
    ],
  },
  'p13-04': {
    name: 'Digital Penetration / Immersion Thermometer',
    specs: [
      'Measuring Range: -50 ... +300 °C · 140 mm stainless immersion probe',
      'Accuracy & Rating: ±0.5 °C · Hold, Min/Max & splash-proof design',
      'Application: Food production, HACCP checks, liquids & lab samples',
    ],
  },
  'p13-05': {
    name: 'LT-102 Digital Refrigerator Thermometer',
    specs: [
      'Measuring Range: -40 ... +70 °C · Cabled sensor reads with door closed',
      'Protection & Std.: IP65 waterproof · EN 13485 cold-chain compliant',
      'Alarm: Audible & visual alert for low/high temperature excursions',
    ],
  },
  'p13-06': {
    name: 'Custom-Manufactured Thermocouples',
    specs: [
      'Production: Custom diameter, length, bend & fittings per drawings',
      'Elements: Types K, J, T, E, N, S thermocouples & Pt100/Pt1000',
      'Cable: Metal-braided, PTFE or silicone high-temperature leads',
    ],
  },
  'p13-07': {
    name: 'Infrared Thermometer',
    specs: [
      'Measuring Range: -50 ... +1000 °C (by model) non-contact laser targeting',
      'Optics: 12:1 / 30:1 D:S distance-to-spot ratio · Adjustable emissivity',
      'Application: Moving parts, high-voltage panels & furnace surfaces',
    ],
  },
  'p13-08': {
    name: 'Machine Thermometer (V-Type)',
    specs: [
      'Measuring Range: -30 ... +200 °C / 0...120 °C die-cast aluminum body',
      'Stem Lengths: 40, 63, 100 & 160 mm brass or stainless thermowell',
      'Application: Marine engines, boiler rooms, compressors & pipelines',
    ],
  },
  'p13-09': {
    name: 'Pencil-Type Mineral-Insulated Thermocouple (K, T, J, N, S)',
    specs: [
      'Temperature Range: -200 ... +1200 °C (by type) · 1.5–6 mm probe OD',
      'Construction: Bendable MgO mineral-insulated stainless/Inconel sheath',
      'Application: Mold temps, plastic extrusion, food & laboratory testing',
    ],
  },

  // ===================== PAGE 14: METEOROLOGICAL INSTRUMENTS =====================
  'p14-01': {
    name: 'KT-17 Signal Converter',
    specs: [
      'Input: Pt100, mV (Pyranometer), 0...10 V or resistance sensor signals',
      'Output & Isolation: Galvanically isolated 4...20 mA · 17.5 mm DIN rail',
      'Application: Adapting meteorological sensors to PLCs & data loggers',
    ],
  },
  'p14-02': {
    name: 'MultiCon Universal Data Logger',
    specs: [
      'Screen & Channels: 5.7" color touch TFT · Up to 48 universal inputs',
      'Connectivity: RS485 Modbus RTU Master/Slave, Ethernet & USB export',
      'Features: Real-time trend graphs, alarm relays & virtual math channels',
    ],
  },
  'p14-03': {
    name: 'Meteorological Weather Station Instrument Family',
    specs: [
      'Architecture: Irradiance, wind speed/direction, pyranometer, pressure & T/RH',
      'Integration: KT-17 converters & 4...20 mA / RS485 Modbus data logger',
      'Connectivity: PLC, SCADA & PC-based solar PV & field monitoring solutions',
    ],
  },
  'p14-04': {
    name: 'Universal Panel Indicator',
    specs: [
      'Input: Supports 4...20 mA, 0...10 V, Pt100 & all thermocouple types',
      'Outputs: Up to 3 programmable alarm relays + RS485 Modbus',
      'Size & Rating: 96×48 mm or 48×48 mm cutout · IP65 front bezel',
    ],
  },
  'p14-05': {
    name: 'UDL Logger Modbus Data Recorder',
    specs: [
      'Inputs: Multi-channel 4...20 mA analog & RS485 Modbus sensor reading',
      'Power & Mount: 24 VDC · Industrial DIN-rail field recorder',
      'Application: Solar PV plants, wind monitoring & environmental cabinets',
    ],
  },
  'p14-06': {
    name: 'Complete Meteorological Weather Station',
    specs: [
      'Scope: Wind speed, direction, temperature, humidity, irradiance & pressure',
      'Structure: Galvanized/aluminum mast, surge protection & IP66 enclosure',
      'Track Record: Installed across more than 50 field meteorology sites',
    ],
  },

  // ===================== PAGE 15: METEOROLOGICAL INSTRUMENTS =====================
  'p15-01': {
    name: 'Professional Wind Direction Sensor',
    specs: [
      'Measuring Range: 0 ... 360° continuous angle · Start threshold < 0.4 m/s',
      'Output Signal: 4...20 mA, 0...10 V or RS485 Modbus RTU',
      'Durability: Withstands up to 70 m/s wind · Heated option · IP65',
    ],
  },
  'p15-02': {
    name: 'Professional 70 m/s Wind Speed Sensor',
    specs: [
      'Measuring Range: 0.5 ... 70 m/s (250 km/h) 3-cup anemometer',
      'Output Signal: 4...20 mA, 0...10 V, pulse or RS485 Modbus',
      'Housing: Anodized aluminum & stainless bearings · WMO compliant',
    ],
  },
  'p15-03': {
    name: '70 m/s Ultrasonic Wind Speed & Direction Sensor',
    specs: [
      'Technology: Solid-state ultrasonic sensing with no moving parts',
      'Range: 0...70 m/s speed + 0...360° direction · ±2% accuracy',
      'Output & Heat: RS485 Modbus / SDI-12 / NMEA · Built-in de-icing heater',
    ],
  },
  'p15-04': {
    name: 'Solar Irradiance Sensor',
    specs: [
      'Measuring Range: 0 ... 1500 W/m² monocrystalline reference solar cell',
      'Output Signal: RS485 Modbus RTU or 4...20 mA + cell temperature output',
      'Application: Solar PV power plant performance ratio (PR) monitoring',
    ],
  },
  'p15-05': {
    name: 'Class A Pyranometer',
    specs: [
      'Standard: ISO 9060:2018 Class A (Secondary Standard) flat thermopile',
      'Measuring Range: 0 ... 4000 W/m² · 280 ... 3000 nm spectral band',
      'Output: mV, 4...20 mA or Modbus RTU · Integrated level & sun shield',
    ],
  },
  'p15-06': {
    name: 'Illuminance (Light Intensity) Transmitter',
    specs: [
      'Measuring Range: 0 ... 100,000 Lux (multi-range selectable scale)',
      'Output & Display: 0...10 V or 4...20 mA · Optional backlit LCD',
      'Application: Smart building lighting, greenhouses & facade control',
    ],
  },
  'p15-07': {
    name: 'Temperature & Humidity Radiation Shield',
    specs: [
      'Structure: 10-plate UV-resistant white solar radiation & rain shield',
      'Function: Eliminates direct sunlight & wind-induced measurement errors',
      'Mounting: Stainless clamp for Ø30...50 mm poles or wall brackets',
    ],
  },
  'p15-08': {
    name: 'Temperature & Humidity Transmitter',
    specs: [
      'Measuring Range: -40 ... +80 °C · 0 ... 100% RH (±1.5% RH high accuracy)',
      'Output: 4...20 mA, 0...10 V or RS485 Modbus RTU · Dew-point calculation',
      'Filter: Sintered stainless steel or PTFE dust/water-repellent cap',
    ],
  },
  'p15-09': {
    name: 'Air Velocity Transmitter',
    specs: [
      'Measuring Range: 0 ... 20 m/s or 0 ... 30 m/s hot-wire sensor',
      'Output Signal: 4...20 mA or 0...10 V · Simple duct flange mounting',
      'Application: Ventilation ducts, drying ovens & cleanroom airflow control',
    ],
  },

  // ===================== PAGE 16: MATERIAL TESTING INSTRUMENTS =====================
  'p16-01': {
    name: 'Mechanical Shore A / D Durometer',
    specs: [
      'Standards: Fully compliant with DIN ISO 7619-1, ASTM D2240 & DIN 53505',
      'Range: 0 ... 100 Shore A (soft rubber) or Shore D (hard plastics)',
      'Feature: Drag pointer (peak hold) · German-made reference durometer',
    ],
  },
  'p16-02': {
    name: 'Mechanical Shore A / D Hardness Tester',
    specs: [
      'Scale: 0 ... 100 HA / HD · Large circular dial with 1 Shore resolution',
      'Function: Maximum value drag pointer for repeatable readings',
      'Application: Elastomer, silicone, gasket, tire & thermoplastic QC',
    ],
  },
  'p16-03': {
    name: 'Digital Shore A / D Durometer',
    specs: [
      'Resolution: 0.5 Shore digital LCD · Hold & Zero reset functions',
      'Standard: ISO 7619 & ASTM D2240 · Optional test stand compatibility',
      'Portability: Pocket-size light body supplied with calibration check block',
    ],
  },
  'p16-04': {
    name: 'A456 Coating Thickness Gauge',
    specs: [
      'Substrates: Ferrous (F), non-ferrous (NF) & dual-function (FNF) metals',
      'Range & Speed: 0 ... 1500 µm / 5 mm · Over 70 readings per minute',
      'Data & Bus: Bluetooth & USB ElcoMaster software · 150,000-reading log',
    ],
  },
  'p16-05': {
    name: 'PosiTector 6000 Coating Thickness Gauge',
    specs: [
      'Standards: ISO 2178 / 2360 / 2808, ASTM B499 · Interchangeable probes',
      'Range: 0 ... 1500 µm (heavy-duty models available up to 63 mm)',
      'Durability: IP65 solvent/acid/water-resistant · Wi-Fi & USB reporting',
    ],
  },
  'p16-06': {
    name: 'KG-6000FN Coating Thickness Gauge',
    specs: [
      'Probe: External cabled sensor with automatic Fe/NFe substrate detection',
      'Range: 0 ... 1500 µm · 0.1 µm resolution · ±(1%+1 µm) accuracy',
      'Kit: Color display, calibration foils, zero plates & carrying case',
    ],
  },
  'p16-07': {
    name: 'Charpy Impact Test Reference Specimens',
    specs: [
      'Standard: ISO 148-1 / ASTM E23 Charpy V-notch & U-notch specimens',
      'Energy Levels: Certified low, medium & high impact energy specimens',
      'Application: Verification & calibration of pendulum impact testers',
    ],
  },
  'p16-08': {
    name: 'KHL-40B Metal Hardness Tester',
    specs: [
      'Scales: Instant conversion between HLD, HRC, HRB, HB, HV and HS',
      'Method: Leeb rebound (Type D probe) · 360° impact direction correction',
      'Application: Large castings, shafts, gears & structural steelwork',
    ],
  },
  'p16-09': {
    name: 'Hardness Reference Test Blocks',
    specs: [
      'Scales: Certified reference blocks for HRC, HRB, HV, HB, Leeb & Shore',
      'Traceability: Supplied with ISO 6506 / 6507 / 6508 calibration cert.',
      'Application: Periodic verification of benchtop & portable testers',
    ],
  },

  // ===================== PAGE 17: POSITION SENSORS =====================
  'p17-01': {
    name: 'Draw-Wire Position Sensors (SX135)',
    specs: [
      'Measuring Range: 2,000 ... 42,500 mm (42.5 m) long-stroke linear travel',
      'Outputs: Potentiometer, 4...20 mA, 0...10 V, Encoder, CANopen & SSI',
      'Protection: IP65/IP67 heavy-duty aluminum · ±0.02% linearity',
    ],
  },
  'p17-02': {
    name: 'Draw-Wire Position Sensors (FX-HM)',
    specs: [
      'Measuring Range: 1,000 ... 6,000 mm · Dual-chamber industrial drum',
      'Outputs: Analog (0...10 V / 4...20 mA) or digital encoder signals',
      'Application: Mobile machinery, crane booms, lifts & hydraulic platforms',
    ],
  },
  'p17-03': {
    name: 'Inductive Displacement Sensors (LVDT)',
    specs: [
      'Measuring Range: ±1 mm ... ±500 mm · Contactless differential transformer',
      'Advantage: Infinite mechanical life, sub-micron resolution & high-temp.',
      'Application: Turbine valves, material testing & precision automation',
    ],
  },
  'p17-04': {
    name: 'Inductive Displacement Sensors (LVIT)',
    specs: [
      'Measuring Range: 10 ... 300 mm · Integrated DC signal conditioning',
      'Output Signal: 0...10 V or 4...20 mA · Rod-end joints for easy mounting',
      'Protection: IP67 stainless steel body · High vibration tolerance',
    ],
  },
  'p17-05': {
    name: 'Laser Distance Sensors',
    specs: [
      'Measuring Range: 2 mm to 300 m high-speed triangulation / TOF lasers',
      'Resolution: Down to 1 µm · Sampling rates up to 10 kHz',
      'Outputs: 4...20 mA, 0...10 V, RS232/RS485 & switching outputs',
    ],
  },
  'p17-06': {
    name: 'Linear Potentiometer LRW',
    specs: [
      'Measuring Range: 50 ... 1000 mm · Conductive plastic resistive track',
      'Linearity: ±0.05% FS · High repeatability (< 0.01 mm)',
      'Connection: Rod-actuated mount with DIN 43650 plug or cable output',
    ],
  },
  'p17-07': {
    name: 'Linear Potentiometer LRW2 / LRW3',
    specs: [
      'Measuring Range: 25 ... 300 mm compact cylindrical stainless body',
      'Options: Spring-return plunger or articulated rod-end joints',
      'Protection: IP65 / IP67 · Slim profile ideal for tight installations',
    ],
  },
  'p17-08': {
    name: 'Linear Potentiometer LZW',
    specs: [
      'Measuring Range: 50 ... 750 mm · Heavy-duty double rod-end joints',
      'Speed & Life: 10 m/s max stroke speed · >100M cycles mechanical life',
      'Application: Injection molding, presses & external cylinder sensing',
    ],
  },
  'p17-09': {
    name: 'Analog Magnetic Linear Scales MXAZ',
    specs: [
      'Measuring Range: 100 ... 2000 mm depending on magnetic tape length',
      'Output Signal: 0...10 V or 4...20 mA absolute analog position',
      'Protection: IP67 contactless sensing immune to dust, oil & coolant',
    ],
  },

  // ===================== PAGE 18: POSITION SENSORS =====================
  'p18-01': {
    name: 'Digital Magnetic Linear Scales (MXW11 / MXI11)',
    specs: [
      'Resolution: 1 µm / 5 µm / 10 µm · Continuous lengths up to 50 meters',
      'Output Protocol: HTL / TTL (A, B, Z) incremental quadrature signals',
      'Advantage: Wear-free contactless readhead resistant to dirt & oil',
    ],
  },
  'p18-02': {
    name: 'Non-Contact Inductive Sensors (ISZL)',
    specs: [
      'Measuring Range: 0 ... 40 mm linear analog distance to metal targets',
      'Output Signal: 0...10 V or 4...20 mA · M8, M12, M18 & M30 housings',
      'Protection: IP67 / IP68 stainless steel · Short-circuit protected',
    ],
  },
  'p18-03': {
    name: 'Eddy Current Probe WST',
    specs: [
      'Measuring Range: 0.4 ... 15 mm · Sub-micron resolution (< 0.1 µm)',
      'Bandwidth: Up to 25 kHz for high-speed shaft vibration & runout',
      'Endurance: Unaffected by oil, water & high heat (-40...+180 °C)',
    ],
  },
  'p18-04': {
    name: 'Magnetostrictive Transducer MAB',
    specs: [
      'Measuring Range: 50 ... 4500 mm · Contactless magnetic position cursor',
      'Outputs: 4...20 mA, 0...10 V, SSI, CANopen & Profibus interfaces',
      'Housing: Profile (MAB) or 350 bar in-cylinder rod (MAH) versions',
    ],
  },
  'p18-05': {
    name: 'Analog Rotary Sensor (WP)',
    specs: [
      'Measuring Range: 0 ... 360° full turn or multi-turn angular position',
      'Output: Potentiometer, 0...10 V or 4...20 mA industrial signal',
      'Technology: Contactless Hall-effect or long-life conductive plastic',
    ],
  },
  'p18-06': {
    name: 'SSI Absolute Rotary Encoders',
    specs: [
      'Resolution: Up to 16-bit single-turn / 29-bit multi-turn absolute',
      'Interfaces: SSI, Profibus, Profinet, EtherCAT & CANopen fieldbuses',
      'Mechanics: Solid shaft or hollow shaft options · IP65/IP67 rating',
    ],
  },
  'p18-07': {
    name: 'Digital Gauging Probes (GMR)',
    specs: [
      'Measuring Range: 10 ... 100 mm · 0.5 µm or 1 µm high resolution',
      'Structure: Ball-bearing spindle · Spring-return or pneumatic drive',
      'Application: Automated tolerance gauging stations & QC fixtures',
    ],
  },
  'p18-08': {
    name: 'Digital Linear Scale (DMO)',
    specs: [
      'Measuring Range: 50 ... 3000 mm · Optical or magnetic scale system',
      'Resolution: 1 µm / 5 µm · IP67 double-lip sealed aluminum extrusion',
      'Application: CNC machining centers, lathes, mills & axis feedback',
    ],
  },
  'p18-09': {
    name: 'Ultrasonic Sensors UFA2',
    specs: [
      'Measuring Range: 30 mm ... 6000 mm · Color- & transparency-independent',
      'Outputs: 4...20 mA / 0...10 V analog & teach-in switching outputs',
      'Application: Liquid level, clear film/glass detection & roll diameter',
    ],
  },

  // ===================== PAGE 19: POSITION SENSORS =====================
  'p19-01': {
    name: 'Eddy Current Sensors (TX Series)',
    specs: [
      'Controller: Compact single- or dual-channel signal conditioner (TX)',
      'Output & Band: 0...10 V / 4...20 mA · 25 kHz dynamic frequency response',
      'Use: Micron-level gap sensing on ferrous & non-ferrous metals',
    ],
  },
  'p19-02': {
    name: 'LVDT External Conditioning Electronics',
    specs: [
      'Function: Sine-wave excitation & synchronous demodulation for LVDTs',
      'Output Signal: ±10 V, 0...10 V & 4...20 mA · Zero/Gain trimmers',
      'Mounting: DIN-rail module · 24 VDC supply · High noise immunity',
    ],
  },
  'p19-03': {
    name: 'Draw-Wire Sensor Series (S5, S8, S12)',
    specs: [
      'Measuring Range: 150 mm ... 50,000 mm wide-stroke compact family',
      'Outputs: Potentiometric, 4...20 mA, 0...10 V, SSI & encoder outputs',
      'Mechanics: High-tensile stainless measuring wire · IP65/IP67 options',
    ],
  },
  'p19-04': {
    name: 'Digital Display Unit - Magnescale (LT10A)',
    specs: [
      'Resolution: 0.1 µm / 0.5 µm ultra-precision magnetic probe readout',
      'Functions: GO/NG tolerance comparator, Peak/Min-Max & zero reset',
      'Interface: RS232C / BCD output · Precision part inspection & labs',
    ],
  },
  'p19-05': {
    name: 'Inductive Displacement Sensors (LVDT)',
    specs: [
      'Measuring Range: ±1 mm ... ±300 mm · Spring-return or unguided core',
      'Endurance: -40 ... +150 °C operation · IP68 pressure-proof models',
      'Linearity: ±0.1% FS · Heavy-duty dual rod-end industrial versions',
    ],
  },
  'p19-06': {
    name: 'Eddy Current Sensors (CM Series)',
    specs: [
      'Design: Miniature high-precision flange & unthreaded cylindrical probes',
      'Range: 0.5 ... 8 mm measuring range · 0.05 µm repeatability',
      'Application: Bearing oil-film thickness, micro-vibration & expansion',
    ],
  },
  'p19-07': {
    name: 'Digital Linear Scales - Magnescale',
    specs: [
      'Technology: Magnetic scale fully immune to oil, dust & condensation',
      'Resolution: 0.05 µm ... 5 µm high-speed linear position feedback',
      'Application: Precision machining centers, grinders & CMM equipment',
    ],
  },
  'p19-08': {
    name: 'Digital Readout Controllers (DRO)',
    specs: [
      'Axes: 1-, 2-, or 3-axis bright LED digital position display (DRO)',
      'Functions: Abs/Inc zero, radius/diameter, bolt-hole & tool offsets',
      'Compatibility: Magnescale & standard TTL/RS422 linear encoders',
    ],
  },
  'p19-09': {
    name: 'General Industrial Position Sensors',
    specs: [
      'Portfolio: Laser, draw-wire, LVDT, eddy current & magnetic sensors',
      'Signals: Analog current/voltage, SSI, CANopen, Profibus & USB',
      'Engineering: Custom sensor + controller pairings for OEM applications',
    ],
  },

  // ===================== PAGE 20: FORCE MEASUREMENT INSTRUMENTS =====================
  'p20-01': {
    name: 'MP10PLUS High-Accuracy Digital Indicator',
    specs: [
      'Accuracy Class: 0.002% (20 ppm) ultra-high precision · 24-bit ADC',
      'Scope: Force, torque & pressure transducers · 10-sensor cal. memory',
      'Connectivity: USB, RS232 & PC software · ISO 376 / EN 10002 cals.',
    ],
  },
  'p20-02': {
    name: 'DTR2 Digital Torque Indicator',
    specs: [
      'Units: Nm, dNm, kgm, lbf·ft · Clockwise & counter-clockwise torque',
      'Functions: Peak Hold, Zero tare & automatic power-off saving',
      'Mounting: Direct compact mount for torque wrenches & rotary sensors',
    ],
  },
  'p20-03': {
    name: 'STAR-T Professional Torque & Force Indicator',
    specs: [
      'Sampling Rate: High-speed peak capture up to 2400 Hz',
      'Memory & I/O: Built-in data logger, USB port & statistical logging',
      'Accuracy: 0.05% FS · Rugged handheld shock-absorbing rubber boot',
    ],
  },
  'p20-04': {
    name: 'TC4 Series Compression Load Cell',
    specs: [
      'Capacity Range: 500 kg ... 50 t compression-type load cell',
      'Precision: ISO 376 Class 00 / 0.5 compliant · 2 mV/V output signal',
      'Housing: Low-profile cylindrical stainless steel · IP67 rated',
    ],
  },
  'p20-05': {
    name: 'Digital Force Gauge (Internal Sensor)',
    specs: [
      'Capacity: 5 N ... 1000 N tension & compression force · ±0.5% accuracy',
      'Features: Rotating backlit LCD, Peak/Track modes & USB data output',
      'Accessories: Hooks, flat/V/cone tips, extension rod & carrying case',
    ],
  },
  'p20-06': {
    name: 'Digital Force Gauge (External S-Type Load Cell)',
    specs: [
      'Capacity: 1 kN ... 200 kN external S-type or load-ring force sensor',
      'Functions: N, kgf, lbf units · Limit alarms & peak value hold',
      'Application: Tensile testing, cable tension & press verification',
    ],
  },
  'p20-07': {
    name: 'Transducers TS Series Tension/Compression Load Cell',
    specs: [
      'Capacity Range: 100 kg ... 20 t bidirectional force measurement',
      'Accuracy: 0.03% combined error · Dual metric threaded mount holes',
      'Material: Nickel-plated or stainless steel · IP67 laser-welded seal',
    ],
  },
  'p20-08': {
    name: 'Transducers CLS Series High-Capacity Load Cell',
    specs: [
      'Capacity Range: 10 t ... 500 t heavy-duty compression testing',
      'Standard: ISO 376 Class 0.5 & Class 1 · Optional TEDS smart ID',
      'Application: Concrete/steel press calibration & structural load tests',
    ],
  },

  // ===================== PAGE 21: MASS & BALANCES =====================
  'p21-01': {
    name: 'Class F1 Calibration Weight Set',
    specs: [
      'Range: 1 mg ... 500 g / 1 kg / 5 kg OIML R111 Class F1 weight sets',
      'Material: Mirror-polished austenitic stainless steel (7.95 g/cm³)',
      'Case: Wooden or aluminum box with tweezers, brush & gloves',
    ],
  },
  'p21-02': {
    name: 'Class E2 Calibration Weight Set',
    specs: [
      'Range: 1 mg ... 1 kg / 5 kg high-precision OIML R111 Class E2 sets',
      'Feature: Ultra-low magnetic susceptibility (< 0.0006), monoblock steel',
      'Application: Analytical balances (0.1/0.01 mg) & accredited mass labs',
    ],
  },
  'p21-03': {
    name: 'Class M1 Stainless Steel Weight Set',
    specs: [
      'Range: 1 mg ... 5 kg / 10 kg OIML R111 Class M1 industrial sets',
      'Material: Corrosion-resistant polished 304 stainless steel',
      'Application: Routine verification of commercial & precision balances',
    ],
  },
  'p21-04': {
    name: 'E2, F1, M1 Individual Calibration Weights',
    specs: [
      'Nominal Values: Individual weights from 1 mg up to 20 kg on request',
      'Classes: OIML R111 compliant E2, F1, F2 and M1 accuracy classes',
      'Protection: Dedicated plastic case & optional calibration certificate',
    ],
  },
  'p21-05': {
    name: 'M1 Cast Iron Test Weight (5 / 10 / 20 / 50 kg)',
    specs: [
      'Capacity: 5 kg, 10 kg, 20 kg & 50 kg rectangular grip-handle weights',
      'Standard & Finish: OIML R111 Class M1 · Anti-corrosion black epoxy',
      'Application: Platform scales, weighbridges & industrial load testing',
    ],
  },
  'p21-06': {
    name: 'M1 Stainless Steel Block Weight',
    specs: [
      'Capacity: 5 kg, 10 kg & 20 kg stackable ergonomic handle blocks',
      'Material: Solid AISI 304 stainless steel · Hygienic easy-clean finish',
      'Application: Calibration of food, pharma & cleanroom platform scales',
    ],
  },
  'p21-07': {
    name: 'Analytical Balances',
    specs: [
      'Capacity & Read.: 120 g ... 520 g · 0.1 mg (0.0001 g) readability',
      'Calibration: Internal motorized auto-calibration & 3-door draft shield',
      'Interfaces: RS232, USB & GLP/GMP compliant printouts & reporting',
    ],
  },
  'p21-08': {
    name: 'Precision Balance',
    specs: [
      'Capacity & Read.: 200 g ... 6000 g · 0.001 g (1 mg) or 0.01 g',
      'Functions: Parts counting, percentage, density & check-weighing',
      'Pan & Display: Stainless steel weighing pan & high-contrast LCD',
    ],
  },
  'p21-09': {
    name: 'Balance Accessories (Density Kit & Handling Tools)',
    specs: [
      'Scope: Solid/liquid density kits, stainless tweezers & cotton gloves',
      'Contents: Beaker, immersion basket, hanger frame & ref. thermometer',
      'Application: Archimedes specific gravity tests for polymers & metals',
    ],
  },

  // ===================== PAGE 22: DIMENSIONAL MEASUREMENT =====================
  'p22-01': {
    name: 'Digital Vernier Calipers',
    specs: [
      'Measuring Range: 0...150 / 200 / 300 / 500 mm · 0.01 mm resolution',
      'Material: Hardened stainless steel frame · IP54/IP67 options',
      'Features: mm/inch conversion, Zero reset & data output port',
    ],
  },
  'p22-02': {
    name: 'Thickness Dial Gauges',
    specs: [
      'Measuring Range: 0...10 / 25 / 50 mm · 0.01 mm or 0.001 mm accuracy',
      'Origin: German-made Käfer mechanical or digital thickness gauges',
      'Application: Sheet metal, paper, board, foil, leather & plastic films',
    ],
  },
  'p22-03': {
    name: 'Mechanical Dial Indicator',
    specs: [
      'Measuring Range: 0...10 mm / 0...30 mm · 0.01 mm or 0.001 mm scale',
      'Standard: DIN 878 compliant · Shockproof mechanism & tolerance markers',
      'Application: Runout, parallelism, flatness & alignment inspections',
    ],
  },
  'p22-04': {
    name: 'Digital & Mechanical Micrometers',
    specs: [
      'Measuring Range: 0...25 / 25...50 / 50...75 / 75...100 mm & sets',
      'Resolution: Digital 0.001 mm (1 µm) · Mech. 0.01 mm · Carbide faces',
      'Protection: IP65 coolant resistance & constant-force ratchet stop',
    ],
  },
  'p22-05': {
    name: 'Digital Welding Gauge',
    specs: [
      'Measurement: Weld reinforcement, undercut depth & bevel (60°/70°/80°/90°)',
      'Resolution: 0.01 mm digital readout · Wear-resistant stainless jaws',
      'Application: Steel structures, pipelines & shipyard weld inspection',
    ],
  },
  'p22-06': {
    name: 'Magnetic Indicator Stand',
    specs: [
      'Holding Force: 60 kgf / 80 kgf switchable on/off permanent magnet base',
      'Adjustment: Precision fine-adjust clamp & V-groove cylindrical base',
      'Compatibility: Fits Ø8 mm stem & dovetail dial/test indicators',
    ],
  },
  'p22-07': {
    name: 'Feeler Gauge Sets',
    specs: [
      'Thickness Range: 0.02 ... 1.00 mm in 13-, 20-, or 32-blade metric sets',
      'Material: Hardened spring steel or non-magnetic brass blades',
      'Application: Valve clearance, mold gaps & machinery assembly checks',
    ],
  },
  'p22-08': {
    name: 'Steel Rules & Straight Edges',
    specs: [
      'Lengths: 150 mm ... 2000 mm stainless steel rules & straight edges',
      'Graduation: Laser-etched markings on glare-free satin chrome finish',
      'Standard: Compliant with DIN 866 / DIN 874 straightness tolerances',
    ],
  },
  'p22-09': {
    name: 'Knife-Edge Straight Edges (DIN 874/00)',
    specs: [
      'Lengths: 50 mm ... 500 mm precision beveled knife-edge measuring lip',
      'Standard: DIN 874/00 high-accuracy grade · Hardened stainless steel',
      'Application: Surface flatness verification via light-gap testing',
    ],
  },
};
