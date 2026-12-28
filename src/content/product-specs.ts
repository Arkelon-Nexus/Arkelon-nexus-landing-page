import type { ProductSpecRow, ProductSpecSection } from '@/types/content';

// Blocks shared by several SingularXYZ receivers (defined once, reused below).
const RTK_ACCURACY: ProductSpecRow = {
  label: 'RTK Accuracy',
  values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'],
};

/** 1408-channel tracking table; `extraRows` defaults to the RTK accuracy row. */
function satellites1408(extraRows: readonly ProductSpecRow[] = [RTK_ACCURACY]): ProductSpecSection {
  return {
    title: 'Satellites Tracking',
    rows: [
      { label: 'Channels', values: ['1408'] },
      { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
      { label: 'GPS', values: ['L1C/A, L1C, L2C, L2P(Y), L5'] },
      { label: 'GLONASS', values: ['G1, G2, G3'] },
      { label: 'Galileo', values: ['E1, E5a, E5b, E6'] },
      { label: 'QZSS', values: ['L1C/A, L1C, L2C, L5'] },
      ...extraRows,
    ],
  };
}

const x1Communication: ProductSpecSection = {
  title: 'Communication',
  rows: [
    { label: '4G modem', values: ['Support'] },
    { label: 'UHF modem', values: ['Up to 15km with optimal conditions'] },
    { label: 'Bluetooth', values: ['BT4.0 dual mode'] },
    { label: 'NFC', values: ['Support'] },
    { label: 'WiFi', values: ['802.11 a/b/g/n/ac'] },
    {
      label: 'Interface',
      values: [
        '1 7-pin lemo port for RS232',
        '1 SIM card slot for 4G',
        '1 TNC connector for UHF antenna',
        '1 Type-C USB port',
      ],
    },
  ],
};

const z1General: ProductSpecSection = {
  title: 'General',
  rows: [
    { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
    { label: 'Battery', values: ['4200 mAh, up to 15 Hours Working Time'] },
    { label: 'Size', values: ['Φ107 mm × 58.7 mm'] },
    { label: 'Weight', values: ['547 g'] },
    { label: 'Waterproof & Dustproof', values: ['IP67'] },
  ],
};

const z1Communication: ProductSpecSection = {
  title: 'Communication',
  rows: [
    { label: 'UHF modem', values: ['Up to 15km with optimal conditions'] },
    { label: 'Bluetooth', values: ['BT4.0 dual mode'] },
    { label: 'NFC', values: ['Support'] },
    { label: 'WiFi', values: ['802.11 a/b/g/n/ac'] },
    {
      label: 'Interface',
      values: [
        '1 Type-C Interface for Data Transmission and Charging',
        '1 SMA Connector for UHF Antenna',
      ],
    },
  ],
};

const orionGeneral: ProductSpecSection = {
  title: 'General',
  rows: [
    { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
    {
      label: 'Battery',
      values: ['4200 mAh, up to 12 Hours Working Time', 'Fast Charge of 3 Hours Charging Time'],
    },
    { label: 'Size', values: ['Φ107 mm × 58.7 mm'] },
    { label: 'Weight', values: ['547 g'] },
    { label: 'Waterproof & Dustproof', values: ['IP67'] },
  ],
};

const orionCommunication: ProductSpecSection = {
  title: 'Communication',
  rows: [
    { label: 'UHF Modem', values: ['Up to 15km with optimal conditions'] },
    { label: 'Bluetooth', values: ['BT4.0 Dual Mode'] },
    { label: 'WiFi', values: ['802.11 a/b/g/n/ac'] },
    { label: 'Interface', values: ['Type-C Interface for Data Transmission and Charging'] },
  ],
};

const orionLaser: ProductSpecSection = {
  title: 'Laser Sensor',
  rows: [
    { label: 'Range', values: ['60m*'] },
    { label: 'Accuracy', values: ['3cm@10m range, within 60° tilt range'] },
    { label: 'Measuring Frequency', values: ['2Hz'] },
  ],
};

/**
 * Specification sheets, keyed by product slug. A product with an entry here gets
 * its own detail page (`/products/<category>/<product>`) and a hero image slot at
 * `public/images/products/heroes/<slug>`. Add an entry to publish another one.
 */
const orionVisual: ProductSpecSection = {
  title: 'Visual Sensor',
  rows: [
    { label: 'Sensor Type', values: ['Camera'] },
    { label: 'Pixel', values: ['Global Shutter with 2 MP'] },
    { label: 'Feature', values: ['Starlight-grade Camera, HD Capture in Weak Light Environment'] },
    { label: 'AR Stakeout', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
  ],
};

/** P2-series wearables; `withTilt` adds the 60° tilt row. */
function p2General(withTilt: boolean): ProductSpecSection {
  return {
    title: 'General',
    rows: [
      ...(withTilt ? [{ label: 'Tilt range', values: ['60° tilt range'] }] : []),
      { label: 'Battery', values: ['4000mAh'] },
      { label: 'Size', values: ['135*70*22mm'] },
      { label: 'Weight', values: ['199g'] },
      { label: 'Waterproof & Dustproof', values: ['IP67'] },
    ],
  };
}

const P2_4G: ProductSpecRow = { label: '4G', values: ['Support'] };
const P2_BLUETOOTH: ProductSpecRow = { label: 'Bluetooth', values: ['BT4.2 BR/EDR'] };

/** P2-series radios; the P2 sheet lists Bluetooth first, the P2 Plus lists 4G first. */
function p2Communication(bluetoothFirst: boolean): ProductSpecSection {
  return {
    title: 'Communication',
    rows: [
      ...(bluetoothFirst ? [P2_BLUETOOTH, P2_4G] : [P2_4G, P2_BLUETOOTH]),
      { label: 'WiFi', values: ['802.11 b/g/n'] },
    ],
  };
}

/** Sfaira ONE-series pole receivers; the ONE adds the 60° tilt row, the ONE Plus lists Bluetooth first. */
function sfairaGeneral(variant: 'one' | 'one-plus'): ProductSpecSection {
  const bluetooth: ProductSpecRow = { label: 'Bluetooth', values: ['BT4.0'] };
  const common: ProductSpecRow[] = [
    { label: 'Battery', values: ['4800 mAh, 16 hours working time'] },
    { label: 'Size', values: ['Φ50 mm × 149 mm'] },
    { label: 'Weight', values: ['409g'] },
    { label: 'Waterproof & Dustproof', values: ['IP65'] },
  ];
  return {
    title: 'General',
    rows:
      variant === 'one'
        ? [{ label: 'Tilt range', values: ['60° tilt range'] }, ...common, bluetooth]
        : [bluetooth, ...common],
  };
}

const p2Functionality: ProductSpecSection = {
  title: 'Functionality',
  rows: [
    { label: 'Visual Alert', values: ['Two bright lights flash to provide a warning signal'] },
    { label: 'Auditory Alert', values: ['Emits a loud and distinctive sound as an alert'] },
    { label: 'Vibration alert', values: ['The wearable vibrates vigorously to alert the wearer'] },
  ],
};

export const productSpecs: Readonly<Record<string, readonly ProductSpecSection[]>> = {
  'h1-handheld-3d-laser-scanner': [
    {
      title: 'Laser System',
      rows: [
        { label: 'Laser Product Classification', values: ['Class 1 Eye Safe'] },
        { label: 'Accuracy', values: ['1.5cm@10m; 3cm@20m; 5cm@40m'] },
        { label: 'Scan Radius', values: ['40-70m (measured at >10% or >80% reflectivity)'] },
        { label: 'Max. Effective Measurement Rate', values: ['480,000 points/sec'] },
        { label: 'Wavelength', values: ['905nm'] },
        { label: 'FOV', values: ['360°(H) × 63.5°(V)'] },
      ],
    },
    {
      title: 'Imaging System',
      rows: [
        { label: 'Camera System', values: ['Fisheye camera *2', 'NIR tracking camera *1'] },
        { label: 'Resolution', values: ['13 MP (fisheye camera)'] },
        { label: 'Sensor Size', values: ['1-inch CMOS (fisheye camera)'] },
        { label: 'HDR Mode', values: ['Supports 3–5 EV'] },
        { label: 'FOV', values: ['360° × 300°'] },
      ],
    },
    {
      title: 'Data Output',
      rows: [
        { label: 'Point Cloud (color)', values: ['PCD, LAS, E57, PLY'] },
        { label: 'Mesh (color)', values: ['OBJ'] },
        { label: '3D Gaussian Splatting', values: ['PLY'] },
      ],
    },
    {
      title: 'GNSS Performance',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'GNSS', values: ['GPS/BDS/GLONASS/Galileo/QZSS/NavIC'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      ],
    },
  ],

  'h2-handheld-3d-laser-scanner': [
    {
      title: 'Laser System',
      rows: [
        { label: 'Laser product classification', values: ['Class 1 Eye Safe'] },
        { label: 'Accuracy', values: ['1cm@10m'] },
        { label: 'Scan radius', values: ['40-70m (measured at >10% or >80% reflectivity)'] },
        { label: 'Max. effective measurement rate', values: ['200,000 points/sec'] },
        { label: 'FOV (horizontal)', values: ['360°'] },
        { label: 'FOV (vertical)', values: ['59° (-7° to 52°)'] },
        { label: 'Scanning channel', values: ['40-lines'] },
      ],
    },
    {
      title: 'Imaging System',
      rows: [
        { label: 'Number of cameras', values: ['3 fisheye cameras'] },
        { label: 'Camera type', values: ['Global shutter'] },
        { label: 'Resolution', values: ['2 MP per camera'] },
        {
          label: 'FOV (per camera)',
          values: ['Horizontal: 127°', 'Vertical: 101°', 'Diagonal: 170°'],
        },
      ],
    },
    {
      title: 'Connectivity & Expansion',
      rows: [
        { label: 'Interface', values: ['Type C-USB 3.0'] },
        { label: 'Storage', values: ['Built-in SSD, 256 GB'] },
        { label: 'Network', values: ['WiFi'] },
        { label: 'GNSS RTK', values: ['Optional 1408-channel GNSS engine'] },
        {
          label: 'Data Output Format (post-processing software)',
          values: ['PCD, LAS, E57, LAZ, PLY, OBJ, DXF (indoor floor plan)'],
        },
      ],
    },
    {
      title: 'Physical & Electrical',
      rows: [
        { label: 'Size', values: ['115*113*120mm (without handle)'] },
        { label: 'Weight', values: ['740g without handle'] },
        {
          label: 'Battery Handle',
          values: ['4000mAh, support up to 2-hour continuous work', 'Weight: 485g'],
        },
      ],
    },
  ],

  't8-pro-gnss-tablet': [
    {
      title: 'General',
      rows: [
        { label: 'CPU', values: ['Qualcomm 1.8GHz, octa-core'] },
        { label: 'OS', values: ['Android 10'] },
        { label: 'LCD Display', values: ['8" HD Capacitive screen, 1280*800 pixels'] },
        { label: 'Size', values: ['235mm*146mm*13mm'] },
        { label: 'Weight', values: ['700g, with helix antenna'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
        { label: 'Battery', values: ['9000mAh, 12hrs working time'] },
      ],
    },
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
        { label: 'GPS', values: ['L1C/A, L1C, L2C, L2P(Y), L5'] },
        { label: 'GLONASS', values: ['G1, G2, G3'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6'] },
        { label: 'QZSS', values: ['L1C/A, L1C, L2C, L5'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      ],
    },
  ],

  'stsa9-android-total-station': [
    {
      title: 'System',
      rows: [
        { label: 'Operating system', values: ['Android 9.0'] },
        { label: 'CPU', values: ['Qualcomm MSM8953'] },
        { label: 'Storage', values: ['3GB RAM + 32GB ROM'] },
      ],
    },
    {
      title: 'Measurement',
      rows: [
        { label: 'Distance Range', values: ['Non-prism: 1500 m', 'Single prism: 5000 m'] },
        { label: 'Distance Accuracy (reflector)', values: ['2 mm+2 ppm'] },
        { label: 'Angle Measurement Time', values: ['2"'] },
        { label: 'Angle Minimum Reading', values: ['1"'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Display', values: ['Dual-side 5-inch LCD graphic touch screen'] },
        { label: 'Resolution', values: ['1280*720'] },
        { label: 'Size', values: ['206mm × 200mm × 353mm'] },
        { label: 'Weight', values: ['6.0 kg'] },
        { label: 'Waterproof & dustproof', values: ['IP55'] },
        { label: 'Plummet', values: ['Laser plummet'] },
      ],
    },
  ],

  'sts1-total-station': [
    {
      title: 'Measurement',
      rows: [
        { label: 'Distance Range', values: ['Non-prism: 1000 m', 'Single prism: 5000 m'] },
        {
          label: 'Distance Accuracy',
          values: ['2 mm+2 ppm (reflector)', '3 mm+2 ppm (reflectorless)'],
        },
        { label: 'Angle Minimum Reading', values: ['1"'] },
        { label: 'Angle Accuracy', values: ['2"'] },
        { label: 'Telescope Magnification', values: ['30x'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Display', values: ['2.7" dual-side LCD'] },
        { label: 'Keyboard', values: ['Alphanumeric 28 Keys with backlight'] },
        { label: 'Size', values: ['206mm × 200mm × 353mm'] },
        { label: 'Weight', values: ['6.0 kg'] },
        { label: 'Waterproof & dustproof', values: ['IP54'] },
        { label: 'Plummet', values: ['Laser plummet'] },
      ],
    },
  ],

  'ts1000-total-station': [
    {
      title: 'Measurement',
      rows: [
        { label: 'Distance Range', values: ['Non-prism: 1000 m', 'Single prism: 7500 m'] },
        {
          label: 'Distance Accuracy',
          values: ['Non-prism: 5 mm+3 ppm', 'Single prism: 2 mm+2 ppm'],
        },
        { label: 'Angle Measurement Time', values: ['0.1 s'] },
        { label: 'Angle Accuracy', values: ['2" (0.6 mgon)'] },
        { label: 'Telescope Magnification', values: ['30x'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Display', values: ['Dual side, 192 × 128 pixel'] },
        { label: 'Keyboard', values: ['Alphanumerical keyboard, 24 keys'] },
        { label: 'Size', values: ['190 × 210 × 350 mm'] },
        { label: 'Weight', values: ['6.5 kg'] },
        { label: 'Waterproof & dustproof', values: ['IP54'] },
        { label: 'Plummet', values: ['Red laser, 1.5mm accuracy'] },
      ],
    },
  ],

  'sts2-total-station': [
    {
      title: 'Measurement',
      rows: [
        { label: 'Distance Range', values: ['Non-prism: 1000 m', 'Single prism: 5000 m'] },
        {
          label: 'Distance Accuracy',
          values: ['Non-prism: 2 mm+2 ppm', 'Single prism: 3 mm+2 ppm'],
        },
        { label: 'Angle Minimum Reading', values: ['1"'] },
        { label: 'Angle Accuracy', values: ['2"'] },
        { label: 'Telescope Magnification', values: ['30x'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Display', values: ['2.7" dual-side LCD'] },
        { label: 'Keyboard', values: ['Alphanumeric 29 Keys with backlight'] },
        { label: 'Size', values: ['206mm × 200mm × 353mm'] },
        { label: 'Weight', values: ['6.0 kg'] },
        { label: 'Waterproof & dustproof', values: ['IP54'] },
        { label: 'Plummet', values: ['Laser plummet'] },
      ],
    },
  ],

  'ht6-handheld-terminal': [
    {
      title: 'General',
      rows: [
        { label: 'CPU', values: ['Qualcomm Octa-core CPU, 1.8 GHz'] },
        { label: 'OS', values: ['Android 10.0 GMS'] },
        { label: 'Storage', values: ['4 GB RAM + 64 GB ROM'] },
        {
          label: 'LCD Display',
          values: ['6” IPS LCD, 500nits sunlight readable, capacitive multi-touch'],
        },
        { label: 'Resolution', values: ['1440×720 pixel'] },
        { label: 'Battery', values: ['5000mAh Lithium-ion battery, 12 hours of operation'] },
        { label: 'Size', values: ['81.6mm × 162mm × 13mm'] },
      ],
    },
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b*'] },
        { label: 'GPS', values: ['L1C/A, L2C, L2P, L5'] },
        { label: 'GLONASS', values: ['G1, G2'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6*'] },
        { label: 'SBAS', values: ['WAAS, EGNOS, SDCM, BDSBAS, GAGAN'] },
        { label: 'PPP', values: ['Available with enhanced version'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      ],
    },
  ],

  'th10-tablet': [
    {
      title: 'System',
      rows: [
        { label: 'CPU', values: ['Octa-Core CPU (4×2.0 GHz + 4×1.8 GHz)'] },
        { label: 'Operating System', values: ['Android 12'] },
        { label: 'RAM', values: ['6GB'] },
        { label: 'ROM', values: ['128GB'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'LCD Display', values: ['10.1" HD'] },
        { label: 'Size', values: ['268.5mm*173.5mm*14.2mm'] },
        { label: 'Weight', values: ['880g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
        { label: 'Battery', values: ['9000mAh Li-ion battery series'] },
      ],
    },
  ],

  'sc260-data-collector': [
    {
      title: 'System',
      rows: [
        { label: 'CPU', values: ['8 core 2.0GHz'] },
        { label: 'Operating System', values: ['Android 11'] },
        { label: 'RAM', values: ['4GB'] },
        { label: 'ROM', values: ['64GB'] },
        { label: 'Battery', values: ['9000mAh, more than 18 hours working time with screen on'] },
        { label: 'Communication', values: ['Bluetooth/Wi-Fi/4G/NFC/USB'] },
      ],
    },
    {
      title: 'General',
      rows: [
        {
          label: 'Screen',
          values: ['5.45-Inch HD highlight screen, 5-point capacitive touch screen'],
        },
        { label: 'Resolution', values: ['720*1440 pixels'] },
        { label: 'Keyboard', values: ['QWERTY keyboard'] },
        { label: 'Size', values: ['221*78*16.5mm'] },
        { label: 'Waterproof & dustproof', values: ['IP68'] },
      ],
    },
  ],

  'sc200-data-collector': [
    {
      title: 'System',
      rows: [
        { label: 'CPU', values: ['8 core 2.0GHz'] },
        { label: 'Operating System', values: ['Android 11'] },
        { label: 'RAM', values: ['4GB'] },
        { label: 'ROM', values: ['64GB'] },
        { label: 'Battery', values: ['7700mAh, more than 12 hours working time with screen on'] },
        { label: 'Communication', values: ['Bluetooth/Wi-Fi/4G/NFC/USB'] },
      ],
    },
    {
      title: 'General',
      rows: [
        {
          label: 'Screen',
          values: ['5.5-Inch HD highlight screen, 5-point capacitive touch screen'],
        },
        { label: 'Resolution', values: ['720*1440 pixels'] },
        { label: 'Keyboard', values: ['QWERTY keyboard'] },
        { label: 'Size', values: ['221*77.7*16mm'] },
        { label: 'Waterproof & dustproof', values: ['IP67'] },
      ],
    },
  ],

  'sc300-data-collector': [
    {
      title: 'System',
      rows: [
        { label: 'CPU', values: ['8 core 2.0GHz'] },
        { label: 'Operating System', values: ['Android 12'] },
        { label: 'RAM', values: ['4GB'] },
        { label: 'ROM', values: ['64GB'] },
        { label: 'Battery', values: ['7700mAh, more than 16 hours working time with screen on'] },
        { label: 'Communication', values: ['Bluetooth/Wi-Fi/4G/NFC/USB'] },
      ],
    },
    {
      title: 'General',
      rows: [
        {
          label: 'Screen',
          values: ['6-Inch HD highlight screen, 5-point capacitive touch screen'],
        },
        { label: 'Resolution', values: ['720*1440 pixels'] },
        { label: 'Keyboard', values: ['QWERTY keyboard'] },
        { label: 'Size', values: ['244.75*84.7*20.9mm'] },
        { label: 'Weight', values: ['401g (Including battery)'] },
        { label: 'Waterproof & dustproof', values: ['IP67'] },
      ],
    },
  ],

  't8-tablet': [
    {
      title: 'System',
      rows: [
        { label: 'CPU', values: ['2.0 GHz'] },
        { label: 'Operating System', values: ['Android 10'] },
        { label: 'RAM', values: ['4GB'] },
        { label: 'ROM', values: ['64GB'] },
        { label: 'Battery', values: ['9000mAh'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'LCD', values: ['8" HD, 1280*800 pixels'] },
        { label: 'Keyboard', values: ['Power, Volume, F1, F2'] },
        { label: 'Size', values: ['237*144*13mm'] },
        { label: 'Weight', values: ['625g'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
      ],
    },
  ],

  'dl07-digital-level': [
    {
      title: 'General',
      rows: [
        {
          label: 'Height Accuracy (standard deviation for 1km double run leveling)',
          values: ['Digital reading: 0.7 mm', 'Optical reading: 1.5 mm'],
        },
        { label: 'Distance Accuracy', values: ['D≤10m: 10mm', 'D>10m: D*0.001'] },
        { label: 'Distance Range', values: ['1.5m - 105m'] },
        {
          label: 'Minimum Display',
          values: ['Height difference: 0.01mm/0.1mm', 'Distance: 0.1cm'],
        },
        { label: 'Measuring Time', values: ['Within 3s in normal condition'] },
      ],
    },
    {
      title: 'Physical & Environmental',
      rows: [
        { label: 'Display', values: ['160*64dpi LCD with illumination'] },
        { label: 'Dimension', values: ['230mm×150mm×210mm'] },
        { label: 'Weight', values: ['2.5kg'] },
        { label: 'Working temperature', values: ['-20°C ~ +50°C'] },
        { label: 'Waterproof & dustproof', values: ['IP54'] },
      ],
    },
  ],

  'dl15-digital-level': [
    {
      title: 'General',
      rows: [
        {
          label: 'Height Accuracy (standard deviation for 1km double run leveling)',
          values: ['Digital reading: 1.5 mm', 'Optical reading: 1.5 mm'],
        },
        { label: 'Distance Accuracy', values: ['D≤10m: 10mm', 'D>10m: D*0.001'] },
        { label: 'Distance Range', values: ['1.5m - 105m'] },
        { label: 'Minimum Display', values: ['Height difference: 1mm/0.1mm', 'Distance: 0.1cm'] },
        { label: 'Measuring Time', values: ['Within 3s in normal condition'] },
      ],
    },
    {
      title: 'Physical & Environmental',
      rows: [
        { label: 'Display', values: ['128*32dpi LCD with illumination'] },
        { label: 'Dimension', values: ['230mm×150mm×210mm'] },
        { label: 'Weight', values: ['2.5kg'] },
        { label: 'Working temperature', values: ['-20°C ~ +50°C'] },
        { label: 'Waterproof & dustproof', values: ['IP54'] },
      ],
    },
  ],

  'al15-automatic-level': [
    {
      title: 'General',
      rows: [
        { label: 'Standard Deviation (1 km Double Run, Invar Staff)', values: ['1.5 mm'] },
        { label: 'Magnification', values: ['32x'] },
        { label: 'Field of view', values: ['1°30′'] },
        { label: 'Shortest Focusing Distance', values: ['0.6 m'] },
        { label: 'Objective Aperture', values: ['40 mm'] },
      ],
    },
    {
      title: 'Physical & Environmental',
      rows: [
        { label: 'Dimension', values: ['213 mm × 132 mm × 130 mm'] },
        { label: 'Weight', values: ['1.9 kg'] },
        { label: 'Working temperature', values: ['-20°C ~ +50°C'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
      ],
    },
  ],

  'set1-electronic-theodolite': [
    {
      title: 'Telescope',
      rows: [
        { label: 'Magnification', values: ['30x'] },
        { label: 'Image', values: ['Erect'] },
        { label: 'Field of view', values: ['1°30′'] },
        { label: 'Resolving power', values: ['2.5"'] },
        { label: 'Minimum focus', values: ['1.3 m'] },
        { label: 'Electronic angle measurement accuracy', values: ['2"'] },
      ],
    },
    {
      title: 'General & Physical',
      rows: [
        { label: 'Display', values: ['Two sides LCD'] },
        { label: 'Battery', values: ['1300mAh, 10hrs working time'] },
        { label: 'Compensator range', values: ['±3′'] },
        { label: 'Minimum reading', values: ['1" / 5" / 10"'] },
        { label: 'Dimension', values: ['144×175×324mm'] },
        { label: 'Weight', values: ['4.8 kg'] },
      ],
    },
  ],

  'singularcaster-ntrip-caster-platform': [
    {
      title: 'Functions',
      rows: [
        {
          label: 'Base station management',
          values: ['3 base stations for free', 'Unlimited base stations under license permission'],
        },
        {
          label: 'Online rover management specifications',
          values: ['Unlimited online rovers depending on the platform’s hardware'],
        },
        {
          label: 'User account management specifications',
          values: [
            'Unlimited user accounts depending on the platform’s hardware',
            'User license supports usage period limit, total usage time limit and regional limit',
          ],
        },
      ],
    },
    {
      title: 'Communication',
      rows: [
        { label: 'Supported GNSS', values: ['BDS/GPS/GLONASS/Galileo/QZSS'] },
        { label: 'RTK correction data', values: ['RTCM 2.x', 'RTCM 3.x', 'CMR', 'CMR+'] },
        { label: 'RTD correction data', values: ['RTCM 2.x'] },
        { label: 'Network protocols', values: ['NTRIP Client', 'NTRIP Server'] },
      ],
    },
  ],

  'mr5000-monitoring-radar': [
    {
      title: 'General',
      rows: [
        {
          label: 'Spatial Resolution',
          values: [
            'Range ≤0.15 m, Cross Range ≤5mrad',
            '@100 m, 0.15 m by 0.30 m',
            '@500 m, 0.15 m by 1.50 m',
          ],
        },
        { label: 'Accuracy', values: ['0.1mm'] },
        { label: 'Operating Range', values: ['5km'] },
        {
          label: 'Field of View',
          values: ['Horizontal 360°', 'Vertical 40° (support ±60° adjustment, motorized optional)'],
        },
        { label: 'Sampling Interval', values: ['≤ 1 min'] },
        { label: 'Data Upload Interval', values: ['Adjustable from 1 min to 24 h'] },
        { label: 'Frequency Band', values: ['Ku, 15.7~17.2 GHz'] },
      ],
    },
    {
      title: 'Electrical & Physical',
      rows: [
        { label: 'Power Supply', values: ['AC power / Solar power'] },
        {
          label: 'Power Consumption',
          values: [
            'Average power consumption: ≤45 W',
            'Low-power consumption: ≤15 W (continuous monitoring mode)',
          ],
        },
        { label: 'Input Voltage', values: ['220 VAC'] },
        {
          label: 'Weight',
          values: [
            '≤10 kg (including radar unit, pan-tilt platform, and built-in processing unit)',
          ],
        },
        { label: 'Size', values: ['≤550 × 260 × 350 mm (L × W × H)'] },
        {
          label: 'Housing Material',
          values: ['Engineering-grade plastic and CNC-machined aluminum alloy'],
        },
      ],
    },
    {
      title: 'Communication',
      rows: [
        {
          label: 'Interface connection',
          values: ['Integrated multi-function interface with power and Ethernet'],
        },
        { label: 'Network Access', values: ['Supports external router'] },
      ],
    },
    {
      title: 'Environmental',
      rows: [
        { label: 'Operating Temperature', values: ['-55°C to +65°C'] },
        { label: 'Waterproof & Dustproof', values: ['IP66'] },
      ],
    },
  ],

  'sagro200-auto-steering-system': [
    {
      title: 'S200 GNSS Receiver',
      rows: [
        { label: 'Signal Tracking', values: ['GPS/BDS/GAL/GLO/QZSS'] },
        { label: 'Channel', values: ['1408'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
      ],
    },
    {
      title: 'SEM2 Electric Motor',
      rows: [
        { label: 'Rated Speed', values: ['100rpm'] },
        { label: 'Dimension', values: ['Φ181.5mm * 60.4mm'] },
        { label: 'Rated torque', values: ['9 N*M'] },
      ],
    },
    {
      title: 'GNSS Tablet',
      rows: [
        { label: 'Screen', values: ['10.1" touch screen, 1280 × 800 pixels'] },
        { label: 'CPU', values: ['Quad-Core 2GHz'] },
        { label: 'Communication', values: ['4G/Bluetooth/WiFi/CAN/USB/Serial port'] },
        { label: 'Memory', values: ['2G RAM + 16G ROM, Upgradable'] },
      ],
    },
  ],

  'sagro180-auto-steering-system': [
    {
      title: 'S300 GNSS Receiver',
      rows: [
        { label: 'Signal Tracking', values: ['GPS/BDS/GAL/GLO/QZSS'] },
        { label: 'Communication', values: ['4G/UHF/12-pin multifunction interface'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      ],
    },
    {
      title: 'Electric Motor',
      rows: [
        { label: 'Dimension', values: ['Φ170mm * 76mm'] },
        { label: 'Rated torque', values: ['7 N*M'] },
      ],
    },
    {
      title: 'GNSS Tablet',
      rows: [
        { label: 'Screen', values: ['10.1" touch screen, 1024 × 600 pixels'] },
        { label: 'Communication', values: ['Wi-Fi, Bluetooth, 4G, USB'] },
        { label: 'Memory', values: ['2G RAM + 16G ROM'] },
      ],
    },
  ],

  'sagro150-auto-steering-system': [
    {
      title: 'T10 Plus GNSS Tablet',
      rows: [
        { label: 'Screen', values: ['10.1" touch screen, 1280×800 pixels'] },
        { label: 'CPU', values: ['Quad-Core 2GHz'] },
        { label: 'Communication', values: ['4G/Bluetooth/WiFi/CAN/USB/Serial port'] },
        { label: 'Memory', values: ['2GB RAM+16GB ROM, upgradable'] },
        { label: 'GNSS', values: ['GPS/BDS/GAL/GLO/QZSS'] },
      ],
    },
    {
      title: 'Electric Motor',
      rows: [
        { label: 'Rated speed', values: ['100 rpm'] },
        { label: 'Rated torque', values: ['9 N*M'] },
        { label: 'Dimension', values: ['Φ181.5mm*60.4mm'] },
        { label: 'IP Rating', values: ['IP67'] },
      ],
    },
  ],

  'sv100-gnss-receiver': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
        { label: 'GPS', values: ['L1C/A, L1C, L2C, L2P(Y), L5'] },
        { label: 'GLONASS', values: ['G1, G2, G3'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6'] },
        { label: 'QZSS', values: ['L1C/A, L1C, L2C, L5'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
        {
          label: 'Static Post-processing Accuracy',
          values: ['2.5mm+0.5ppm Horizontally', '5mm+0.5ppm Vertically'],
        },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'OS', values: ['Linux'] },
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'MTBF', values: ['> 20000 hours'] },
        { label: 'Size', values: ['162×142×65 mm, including connectors'] },
        { label: 'Weight', values: ['1.05 kg without battery'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
        { label: 'Storage', values: ['8 GB, support loop recording'] },
      ],
    },
    {
      title: 'Communication',
      rows: [
        { label: 'UHF modem', values: ['Optional'] },
        { label: 'Bluetooth', values: ['BT4.0 dual mode'] },
        { label: '4G', values: ['Support'] },
        { label: 'WiFi', values: ['802.11 a/b/g/n/ac'] },
        {
          label: 'Interface',
          values: [
            '1 10-pin connector, including 1 RS232, 1 PPS output, 1 USB and power supply',
            '1 RJ45 for Ethernet',
            '1 TNC connector for GNSS antenna',
            '1 TNC connector for UHF* antenna',
            '1 SMA connector for 4G antenna',
            '1 SIM card slot',
          ],
        },
        { label: 'Network protocol', values: ['TCP, MQTT*, Ntrip Server, Ntrip Caster'] },
      ],
    },
  ],

  'sagro10-gnss-guidance-system': [
    {
      title: 'GNSS Tablet',
      rows: [
        { label: 'Screen', values: ['10.1" touch screen, 1280×800 pixels'] },
        { label: 'CPU', values: ['Quad-Core 2GHz'] },
        { label: 'Communication', values: ['4G/Bluetooth/WiFi/CAN/USB/Serial port'] },
        { label: 'Memory', values: ['2GB RAM+16GB ROM, upgradable'] },
        { label: 'GNSS', values: ['GPS/BDS/GAL/GLO/QZSS'] },
      ],
    },
  ],

  's20-gnss-receiver': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
        { label: 'GPS', values: ['L1C/A, L1C, L2C, L2P(Y), L5'] },
        { label: 'GLONASS', values: ['G1, G2, G3'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6'] },
        { label: 'QZSS', values: ['L1C/A, L1C, L2C, L5'] },
        { label: 'SBAS', values: ['WAAS, EGNOS, MSAS, GAGAN, SDCM'] },
        { label: 'PPP', values: ['Galileo HAS, BDS B2b'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Size', values: ['Φ150 mm × 58.4 mm'] },
        { label: 'Weight', values: ['424g'] },
        {
          label: 'Interface',
          values: ['DC2.1 female for power supply', 'DB9 female for data transmission'],
        },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
        { label: 'Data Output', values: ['NMEA-0183'] },
      ],
    },
  ],

  's300-gnss-receiver': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I'] },
        { label: 'GPS', values: ['L1C/A, L2P(Y)/L2C, L5'] },
        { label: 'GLONASS', values: ['G1, G2'] },
        { label: 'Galileo', values: ['E1, E5a, E5b'] },
        { label: 'QZSS', values: ['L1, L2, L5'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'GNSS Data output format', values: ['NMEA-0183'] },
        { label: 'GNSS Data output rate', values: ['10Hz'] },
        { label: 'Size', values: ['81*91*59mm'] },
        { label: 'Weight', values: ['1.2kg'] },
        { label: 'Waterproof & dustproof', values: ['IP67'] },
      ],
    },
  ],

  's200-gnss-receiver': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I'] },
        { label: 'GPS', values: ['L1C/A, L1C, L2C, L5'] },
        { label: 'GLONASS', values: ['G1, G2'] },
        { label: 'Galileo', values: ['E1, E5a, E5b'] },
        { label: 'QZSS', values: ['L1, L2, L5'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'GNSS Data output format', values: ['NMEA-0183, binary'] },
        { label: 'GNSS Data output rate', values: ['1~20Hz selectable'] },
        { label: 'INS Data update rate', values: ['1~100Hz selectable'] },
        { label: 'Size', values: ['181.4mm×181.1mm×70mm'] },
        { label: 'Weight', values: ['1.05kg'] },
        { label: 'Waterproof & dustproof', values: ['IP67'] },
      ],
    },
  ],

  'd1-d-external-datalink': [
    {
      title: 'RF Performance',
      rows: [
        { label: 'Frequency Range', values: ['410-470 MHz'] },
        { label: 'Channel Spacing', values: ['25 kHz'] },
        { label: 'Work Mode', values: ['Half-duplex'] },
        { label: 'Frequency Stability', values: ['≤ 1.0ppm'] },
        { label: 'Protocol Type', values: ['Transparent, TRIMTALK, etc.'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Size', values: ['126×71×30mm'] },
        { label: 'Weight', values: ['300g'] },
        { label: 'Waterproof & Dustproof', values: ['IP66'] },
        { label: 'Antenna Interface', values: ['TNC, 50 Ohm'] },
      ],
    },
  ],

  'd1-l-external-datalink': [
    {
      title: 'RF Performance',
      rows: [
        { label: 'Frequency Range', values: ['410-470 MHz'] },
        { label: 'Channel Spacing', values: ['250 kHz'] },
        { label: 'Work Mode', values: ['Half-duplex'] },
        { label: 'Frequency Stability', values: ['1.5 ppm'] },
        { label: 'Protocol Type', values: ['LoRa'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Size', values: ['126×71×30mm'] },
        { label: 'Weight', values: ['300g'] },
        { label: 'Waterproof & Dustproof', values: ['IP66'] },
        { label: 'Antenna Interface', values: ['TNC, 50 Ohm'] },
      ],
    },
  ],

  'sagro100-auto-steering-system': [
    {
      title: 'GNSS Tablet',
      rows: [
        { label: 'Screen', values: ['10.1" touch screen, 1280×800 pixels'] },
        { label: 'CPU', values: ['Quad-Core 2GHz'] },
        { label: 'Communication', values: ['4G/Bluetooth/WiFi/CAN/USB/Serial port'] },
        { label: 'Memory', values: ['2GB RAM+16GB ROM, upgradable'] },
        { label: 'GNSS', values: ['GPS/BDS/GAL/GLO/QZSS'] },
      ],
    },
    {
      title: 'Electric Motor',
      rows: [
        { label: 'Rated speed', values: ['100 rpm'] },
        { label: 'Rated torque', values: ['9 N*M'] },
        { label: 'Dimension', values: ['Φ181.5mm*60.4mm'] },
        { label: 'IP Rating', values: ['IP67'] },
      ],
    },
  ],

  'sl100-gnss-land-leveling-system': [
    {
      title: 'Leveling Performance',
      rows: [{ label: 'Elevation control accuracy', values: ['± 20mm'] }],
    },
    {
      title: 'Standard Package',
      rows: [
        { label: 'GNSS Tablet', values: ['×1'] },
        { label: 'Tablet Bracket', values: ['×1'] },
        { label: 'GNSS antenna', values: ['×1'] },
        { label: 'Manual Controller', values: ['×1'] },
        { label: 'Accessories', values: ['×1 set'] },
      ],
    },
  ],

  'smart-base-station': [
    {
      title: 'Smart Base Settings',
      rows: [
        { label: 'UHF default frequency', values: ['460.05 MHz'] },
        { label: 'Base auto-matching range', values: ['Radius of 5 meters'] },
        { label: 'Maximum base points record', values: ['30 points'] },
        { label: 'Base startup mode', values: ['Automatic startup upon power-on'] },
        {
          label: 'Base configuration interface',
          values: [
            'Web UI via Wi-Fi connection',
            'Supports UHF frequency configuration and base point history viewing/editing',
          ],
        },
      ],
    },
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1408'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
        { label: 'GPS', values: ['L1C/A, L1C, L2C, L2P(Y), L5'] },
        { label: 'GLONASS', values: ['G1, G2, G3'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6'] },
        { label: 'QZSS', values: ['L1C/A, L1C, L2C, L5'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'Communication', values: ['4G*/UHF/Bluetooth/WiFi/USB'] },
        { label: 'Size', values: ['Φ133.5 mm × 67 mm'] },
        { label: 'Weight', values: ['870 g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
        { label: 'Housing material', values: ['Magnesium-aluminum alloy'] },
      ],
    },
  ],

  'sem2-electric-motor': [
    {
      title: 'Physical',
      rows: [
        { label: 'Dimension', values: ['Φ181.5mm*60.4mm'] },
        { label: 'Weight', values: ['2.8 kg'] },
        { label: 'Material', values: ['Aluminum alloy'] },
      ],
    },
    {
      title: 'Motor Parameter',
      rows: [
        { label: 'Rated speed', values: ['100 rpm'] },
        { label: 'Max torque', values: ['9 N*M'] },
        { label: 'Control mode', values: ['Speed Mode, Position Mode'] },
      ],
    },
  ],

  'x1-gnss-receiver': [
    satellites1408(),
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'Battery', values: ['6700 mAh, over 20 hours working time'] },
        { label: 'Size', values: ['Φ133.5 mm × 67 mm'] },
        { label: 'Weight', values: ['870 g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
      ],
    },
    x1Communication,
  ],

  'x1-pro-gnss-receiver': [
    satellites1408(),
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'Battery', values: ['6700 mAh, over 20 hours working time'] },
        { label: 'Size', values: ['Φ133.5 mm × 67 mm'] },
        { label: 'Weight', values: ['870 g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
      ],
    },
    x1Communication,
  ],

  'x1-lite-gnss-receiver': [
    satellites1408(),
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'Battery', values: ['6700 mAh, over 20 hours working time'] },
        { label: 'Size', values: ['Φ133.5 mm × 67 mm'] },
        { label: 'Weight', values: ['870 g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
      ],
    },
    x1Communication,
  ],

  'xbase-gnss-receiver': [
    satellites1408([
      { label: 'RTK Initialization Time', values: ['<5s (typical)'] },
      { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      { label: 'Re-acquisition', values: ['<1s'] },
    ]),
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'Battery', values: ['13200 mAh, 15 Hours Working Time in Radio Base Mode'] },
        { label: 'Size', values: ['Φ145mm × 93mm'] },
        { label: 'Weight', values: ['1204g'] },
        { label: 'Waterproof & Dustproof', values: ['IP68'] },
      ],
    },
    {
      title: 'Communication',
      rows: [
        {
          label: 'UHF Modem',
          values: [
            'Frequency range: 410-470MHz',
            'Protocol: TRIMTALK, SATEL, TRANSEOT, TRIMMARK3, CSS, etc.',
            'Channel spacing: 25KHz',
            'Transmit power: 2W~5W selectable',
          ],
        },
        { label: 'Bluetooth', values: ['BT4.0 Dual Mode'] },
        { label: 'WiFi', values: ['IEEE 802.11 b/g/n'] },
        {
          label: 'Interface',
          values: [
            '1 7-pin lemo port for RS232',
            '1 SMB connector for UHF antenna',
            '1 Type-C USB port',
            '1 SIM card slot for 4G',
          ],
        },
        { label: '4G modem', values: ['Support'] },
        { label: 'NFC', values: ['Support'] },
      ],
    },
  ],

  'z1-gnss-receiver': [satellites1408(), z1General, z1Communication],

  'z1-lite-gnss-receiver': [satellites1408(), z1General, z1Communication],

  'y1-gnss-receiver': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'Channels', values: ['1598'] },
        { label: 'BDS', values: ['B1I, B2I, B3I, B1C, B2a, B2b'] },
        { label: 'GPS', values: ['L1C/A, L2P, L2C, L5, L1C'] },
        { label: 'GLONASS', values: ['G1, G2, G3'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, E6, E5 AltBoc'] },
        { label: 'QZSS', values: ['L1C, L2, L5, L1C/A'] },
        { label: 'RTK Accuracy', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        { label: 'Battery', values: ['2×3300mAh, more than 12 hours working time'] },
        { label: 'Size', values: ['12.3 × 12.3 × 7.0cm'] },
        { label: 'Weight', values: ['834 g, with batteries inside'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
      ],
    },
    {
      title: 'Communication',
      rows: [
        { label: '4G modem', values: ['Support'] },
        { label: 'UHF modem', values: ['Up to 15km with optimal conditions'] },
        { label: 'Bluetooth', values: ['BT4.0'] },
        { label: 'NFC', values: ['Support'] },
        { label: 'WiFi', values: ['IEEE 802.11 a/b/g/n 2.4G 5G'] },
        {
          label: 'Interface',
          values: [
            '1 7-pin lemo port for RS232',
            '1 SIM card slot for 4G',
            '1 TNC connector for UHF antenna',
          ],
        },
      ],
    },
  ],

  'orion-one-ar-gnss-receiver': [
    satellites1408(),
    orionGeneral,
    orionCommunication,
    orionVisual,
    orionLaser,
  ],

  'horus-visual-laser-gnss-receiver': [
    satellites1408([{ label: 'SBAS', values: ['WAAS, EGNOS, MSAS, GAGAN, SDCM'] }]),
    {
      title: 'Accuracy',
      rows: [
        { label: 'RTK', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
        {
          label: 'Static Post-processing',
          values: ['2.5mm+0.5ppm Horizontally', '5mm+0.5ppm Vertically'],
        },
        { label: 'Tilt Surveying', values: ['< ±2.5cm, within 60° Tilt Range'] },
        { label: 'Visual Surveying', values: ['2–5 cm @ 2–20 m range, typical'] },
        { label: 'AR Stakeout', values: ['8mm+1ppm Horizontally', '15mm+1ppm Vertically'] },
        { label: 'Laser tilt surveying', values: ['3 cm @ 10 m range, typical'] },
      ],
    },
    {
      title: 'Hardware',
      rows: [
        { label: 'Platform', values: ['Quad-core 1.5GHz CPU, 2.0Tops NPU'] },
        { label: 'Laser Sensor', values: ['Class 3R, avoid direct eye exposure', 'Range: 120m*'] },
        { label: 'Camera', values: ['Dual-camera with 2MP global shutter', 'Frame: 25 fps'] },
        { label: 'Communication', values: ['UHF/Bluetooth/NFC/WiFi/Type-C USB'] },
        { label: 'Storage', values: ['8 GB'] },
        { label: 'Front panel', values: ['3 LED indicators & 1 power button'] },
      ],
    },
    {
      title: 'General',
      rows: [
        { label: 'WebUI', values: ['Accessible via Wi-Fi'] },
        {
          label: 'Battery',
          values: [
            '6600 mAh, up to 12 hours working time',
            'Fast charge of 3.5 hours charging time',
          ],
        },
        { label: 'Size', values: ['Φ133 mm × 72 mm'] },
        { label: 'Weight', values: ['720g'] },
        { label: 'Waterproof & Dustproof', values: ['IP67'] },
      ],
    },
  ],

  'orion-one-laser-gnss-receiver': [satellites1408(), orionGeneral, orionCommunication, orionLaser],
  'sfaira-one-gnss-receiver': [satellites1408(), sfairaGeneral('one')],

  'sfaira-one-plus-gnss-receiver': [satellites1408(), sfairaGeneral('one-plus')],

  'sa500-choke-ring-gnss-antenna': [
    {
      title: 'Satellites Tracking',
      rows: [
        { label: 'BDS', values: ['B1, B2, B3'] },
        { label: 'GPS', values: ['L1, L2, L5'] },
        { label: 'GLONASS', values: ['G1, G2'] },
        { label: 'Galileo', values: ['E1, E5a, E5b, AltBoc'] },
        { label: 'QZSS', values: ['L1, L2C, L5'] },
      ],
    },
    {
      title: 'LNA Performance',
      rows: [
        { label: 'Gain at Zenith', values: ['7dBi'] },
        { label: 'Phase Center Accuracy', values: ['±1mm'] },
        { label: 'LNA Gain', values: ['50dB±2dB'] },
        { label: 'Noise Figure', values: ['≤2dB'] },
        { label: 'Impedance', values: ['50 Ohm'] },
      ],
    },
  ],

  'p2-gnss-receiver': [satellites1408(), p2General(false), p2Communication(true), p2Functionality],

  'p2-plus-gnss-receiver': [
    satellites1408(),
    p2General(true),
    p2Communication(false),
    p2Functionality,
  ],

  'orion-one-gnss-receiver': [
    satellites1408(),
    orionGeneral,
    orionCommunication,
    orionVisual,
    orionLaser,
  ],
};

export function getProductSpecs(slug: string): readonly ProductSpecSection[] | undefined {
  return productSpecs[slug];
}
