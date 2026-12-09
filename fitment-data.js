export const vehicleCatalog = [
    // ==================== CARS ====================
    {
        id: 'maruti-alto',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Alto (800 / K10)',
        aliases: ['alto', 'alto 800', 'k10', 'maruti'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20L / 40B20L',
                ah: '35Ah',
                exide: 'Exide Mileage / Matrix 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Compact JIS 38B20L left-terminal layout standard across Alto 800 and K10.'
            }
        ]
    },
    {
        id: 'maruti-wagonr',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki WagonR',
        aliases: ['wagonr', 'wagon r', 'maruti', 'cng'],
        variants: [
            {
                label: 'Petrol / CNG (Standard)',
                specCode: '38B20L / 40B20L',
                ah: '35Ah',
                exide: 'Exide Mileage 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Standard 35Ah JIS layout for non Start-Stop WagonR variants.'
            },
            {
                label: 'Idle Start-Stop (ISS)',
                specCode: 'M42 EFB',
                ah: '38Ah–40Ah EFB',
                exide: 'Exide EFB M42',
                amaron: 'Amaron EFB M42',
                note: 'Enhanced Flooded Battery (EFB) required if equipped with Idle Start-Stop.'
            }
        ]
    },
    {
        id: 'maruti-swift',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Swift',
        aliases: ['swift', 'maruti swift', 'hatchback'],
        variants: [
            {
                label: 'Petrol',
                specCode: '38B20L',
                ah: '35Ah',
                exide: 'Exide Mileage 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Standard 38B20L fitment for Petrol Swift models.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN44 / DIN50',
                ah: '44Ah–50Ah',
                exide: 'Exide Mileage MLDIN50',
                amaron: 'Amaron FLO DIN50',
                note: 'DIN50 recessed-post battery built for higher diesel cranking torque.'
            },
            {
                label: 'Smart Hybrid (ISS)',
                specCode: 'M42 / N55 EFB',
                ah: '40Ah–45Ah EFB',
                exide: 'Exide EFB M42 / N55',
                amaron: 'Amaron EFB M42 / N55',
                note: 'EFB technology required for Smart Hybrid Idle Start-Stop models.'
            }
        ]
    },
    {
        id: 'maruti-dzire',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Dzire',
        aliases: ['dzire', 'swift dzire', 'sedan', 'maruti'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20L / 40B20L',
                ah: '35Ah–42Ah',
                exide: 'Exide Mileage MI35L / MI40L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Standard JIS B20 left-terminal battery for Petrol and CNG Dzire.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN50',
                ah: '50Ah',
                exide: 'Exide Mileage MLDIN50',
                amaron: 'Amaron FLO DIN50',
                note: 'Higher cranking DIN50 fitment for Diesel Dzire variants.'
            }
        ]
    },
    {
        id: 'maruti-baleno',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Baleno',
        aliases: ['baleno', 'nexa', 'maruti'],
        variants: [
            {
                label: 'Petrol (Standard)',
                specCode: '38B20L',
                ah: '35Ah',
                exide: 'Exide Mileage 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Standard 38B20L fitment for non-ISS Baleno Petrol.'
            },
            {
                label: 'Mild-Hybrid / Start-Stop',
                specCode: 'N55 / M42 EFB',
                ah: '45Ah EFB',
                exide: 'Exide N55 EFB',
                amaron: 'Amaron N55 EFB',
                note: 'EFB battery engineered for Baleno DualJet Idle Start-Stop systems.'
            }
        ]
    },
    {
        id: 'maruti-celerio',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Celerio',
        aliases: ['celerio', 'maruti'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20L / 40B20L',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage / Epiq 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Compact 38B20L / 40B20L battery (ISS variants may require M42 EFB).'
            }
        ]
    },
    {
        id: 'maruti-ignis',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Ignis',
        aliases: ['ignis', 'nexa', 'maruti'],
        variants: [
            {
                label: 'Petrol',
                specCode: '38B20L',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage 38B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Standard JIS 38B20L fitment for Maruti Ignis.'
            }
        ]
    },
    {
        id: 'maruti-fronx',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Fronx',
        aliases: ['fronx', 'nexa', 'maruti'],
        variants: [
            {
                label: 'Petrol / Turbo',
                specCode: '38B20L / 40B20L',
                ah: '35Ah–42Ah',
                exide: 'Exide Mileage MI35L / MI40B20L',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Matches Petrol & Turbo Fronx (verify EFB if equipped with Start-Stop).'
            }
        ]
    },
    {
        id: 'maruti-brezza',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Brezza / Vitara Brezza',
        aliases: ['brezza', 'vitara brezza', 'maruti'],
        variants: [
            {
                label: 'Petrol (Smart Hybrid)',
                specCode: 'M42 / N55 EFB',
                ah: '45Ah EFB',
                exide: 'Exide M42 EFB',
                amaron: 'Amaron N55 EFB',
                note: 'EFB fitment for Smart Hybrid Brezza; older non-ISS petrol uses 38B20L.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN55',
                ah: '55Ah',
                exide: 'Exide Mileage DIN55',
                amaron: 'Amaron FLO DIN55',
                note: 'High-cranking DIN55 battery for Vitara Brezza DDiS Diesel.'
            }
        ]
    },
    {
        id: 'maruti-ertiga',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Ertiga',
        aliases: ['ertiga', 'mpv', 'maruti'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '40B20L',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage MI40B20L',
                amaron: 'Amaron GO / FLO 40B20L',
                note: 'Standard fitment for Petrol & CNG Ertiga models.'
            },
            {
                label: 'Smart Hybrid (SHVS)',
                specCode: 'N55 / DIN55 EFB',
                ah: '45Ah–65Ah EFB',
                exide: 'Exide EFB Hybrid Spec',
                amaron: 'Amaron Hybrid EFB',
                note: 'EFB battery required for SHVS Start-Stop and dual-battery assist.'
            }
        ]
    },
    {
        id: 'maruti-grand-vitara',
        category: 'Car',
        make: 'Maruti Suzuki',
        name: 'Maruti Suzuki Grand Vitara',
        aliases: ['grand vitara', 'vitara', 'hybrid', 'maruti'],
        variants: [
            {
                label: 'Mild Hybrid Petrol',
                specCode: 'DIN45',
                ah: '45Ah',
                exide: 'Exide Mileage DIN44LH / DIN45',
                amaron: 'Amaron FLO DIN45',
                note: 'European DIN45 fitment for Mild-Hybrid Grand Vitara.'
            },
            {
                label: 'Strong Hybrid',
                specCode: 'DIN45 / EFB-AGM',
                ah: '45Ah–65Ah',
                exide: 'Exide EFB / AGM Series',
                amaron: 'Amaron FLO Hybrid / AGM',
                note: 'Check auxiliary terminal layout before fitment on Strong Hybrid.'
            }
        ]
    },
    {
        id: 'hyundai-grand-i10',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Grand i10 / Nios',
        aliases: ['i10', 'grand i10', 'nios', 'hyundai'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '40LBH / 42B20L',
                ah: '35Ah–42Ah',
                exide: 'Exide Mileage MI40LBH',
                amaron: 'Amaron FLO 40LBH / 42B20L',
                note: 'Low-height LBH terminal layout tailored for Hyundai petrol engine bays.'
            },
            {
                label: 'Diesel',
                specCode: '45D21LBH / DIN50',
                ah: '45Ah–50Ah',
                exide: 'Exide Mileage MI45D21LBH',
                amaron: 'Amaron FLO DIN50',
                note: 'Higher capacity battery for Grand i10 CRDi Diesel.'
            }
        ]
    },
    {
        id: 'hyundai-i20',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai i20',
        aliases: ['i20', 'elite i20', 'hyundai'],
        variants: [
            {
                label: 'Petrol',
                specCode: '40LBH',
                ah: '40Ah',
                exide: 'Exide Mileage 40LBH',
                amaron: 'Amaron FLO 40LBH',
                note: 'Hyundai-specific 40LBH low-base hold-down fitment.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN50',
                ah: '50Ah',
                exide: 'Exide Mileage MLDIN50',
                amaron: 'Amaron FLO DIN50',
                note: 'DIN50 50Ah heavy-duty fitment for Diesel i20.'
            }
        ]
    },
    {
        id: 'hyundai-exter-santro',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Exter / Santro',
        aliases: ['exter', 'santro', 'hyundai'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '40LBH',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage 40LBH',
                amaron: 'Amaron FLO 40LBH / BH40',
                note: 'Factory-spec 40LBH fitment for Hyundai Exter and New Santro.'
            }
        ]
    },
    {
        id: 'hyundai-aura',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Aura',
        aliases: ['aura', 'xcent', 'hyundai'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '40LBH',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage 40LBH',
                amaron: 'Amaron FLO 40LBH',
                note: 'Standard 40LBH fitment for Petrol and CNG Aura.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN50',
                ah: '50Ah',
                exide: 'Exide Mileage DIN50',
                amaron: 'Amaron DIN50 (550114042)',
                note: 'DIN50 50Ah fitment for Diesel Aura.'
            }
        ]
    },
    {
        id: 'hyundai-venue',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Venue',
        aliases: ['venue', 'hyundai'],
        variants: [
            {
                label: 'Petrol / Turbo',
                specCode: '40LBH / DIN45',
                ah: '42Ah–45Ah',
                exide: 'Exide Mileage 40LBH / DIN45',
                amaron: 'Amaron FLO 40LBH / DIN45',
                note: 'Check tray size (40LBH vs DIN45) for 1.2L NA vs 1.0L Turbo Petrol.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN50',
                ah: '50Ah',
                exide: 'Exide Mileage MLDIN50',
                amaron: 'Amaron FLO DIN50',
                note: 'DIN50 battery for 1.5L CRDi Diesel Venue.'
            }
        ]
    },
    {
        id: 'hyundai-verna',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Verna',
        aliases: ['verna', 'hyundai', 'sedan'],
        variants: [
            {
                label: 'Petrol',
                specCode: '40LBH / DIN50',
                ah: '45Ah–50Ah',
                exide: 'Exide Mileage DIN50',
                amaron: 'Amaron FLO 40LBH / DIN50',
                note: 'Verify generation year for 40LBH vs DIN50 tray fitment.'
            },
            {
                label: 'Diesel',
                specCode: '75D23L / DIN60',
                ah: '60Ah–65Ah',
                exide: 'Exide Matrix MT75D23L / DIN60',
                amaron: 'Amaron FLO DIN60',
                note: 'High-capacity 60–65Ah battery for Verna CRDi Diesel.'
            }
        ]
    },
    {
        id: 'hyundai-creta',
        category: 'Car',
        make: 'Hyundai',
        name: 'Hyundai Creta',
        aliases: ['creta', 'hyundai', 'suv'],
        variants: [
            {
                label: 'Petrol',
                specCode: 'DIN50 / DIN60',
                ah: '50Ah–60Ah',
                exide: 'Exide Matrix / Mileage DIN60',
                amaron: 'Amaron FLO DIN60 (or DIN50)',
                note: 'DIN50/DIN60 recessed-post battery for Petrol Creta.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN70 / 90D23L',
                ah: '70Ah',
                exide: 'Exide DIN70 / FMI0-70',
                amaron: 'Amaron DIN70 / BH90D23L',
                note: '70Ah high-cranking battery for Creta 1.5L/1.6L CRDi Diesel.'
            }
        ]
    },
    {
        id: 'tata-tiago',
        category: 'Car',
        make: 'Tata',
        name: 'Tata Tiago / Tigor',
        aliases: ['tiago', 'tigor', 'tata'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20L / 40LBH',
                ah: '35Ah',
                exide: 'Exide Mileage MI35L / MI40LBH',
                amaron: 'Amaron GO / FLO 38B20L',
                note: 'Compact 35Ah battery for Tata Tiago and Tigor Petrol/iCNG.'
            }
        ]
    },
    {
        id: 'tata-punch',
        category: 'Car',
        make: 'Tata',
        name: 'Tata Punch',
        aliases: ['punch', 'tata punch', 'tata'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20L / DIN45',
                ah: '35Ah–42Ah',
                exide: 'Exide Mileage 40LBH / DIN45',
                amaron: 'Amaron GO / FLO 38B20L / DIN45',
                note: 'Exact spec varies between standard and iCNG/Start-Stop trims.'
            }
        ]
    },
    {
        id: 'tata-altroz',
        category: 'Car',
        make: 'Tata',
        name: 'Tata Altroz',
        aliases: ['altroz', 'tata'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN45 / DIN50',
                ah: '44Ah–50Ah',
                exide: 'Exide Mileage / Matrix DIN45 / DIN50',
                amaron: 'Amaron FLO DIN45 / DIN50',
                note: 'DIN45 for Petrol; DIN50 recommended for Diesel & heavy electrical trims.'
            }
        ]
    },
    {
        id: 'tata-nexon',
        category: 'Car',
        make: 'Tata',
        name: 'Tata Nexon',
        aliases: ['nexon', 'tata nexon', 'tata'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN47 / DIN48 EFB',
                ah: '47Ah–50Ah',
                exide: 'Exide DIN47 / DIN50',
                amaron: 'Amaron Duro48 EFB LN1-DIN47R',
                note: 'LN1 / DIN47-DIN50 fitment (EFB recommended for Idle Start-Stop trims).'
            }
        ]
    },
    {
        id: 'tata-harrier-safari',
        category: 'Car',
        make: 'Tata',
        name: 'Tata Harrier / Safari',
        aliases: ['harrier', 'safari', 'tata'],
        variants: [
            {
                label: 'Diesel',
                specCode: 'DIN70 (LN3 EFB)',
                ah: '70Ah–74Ah',
                exide: 'Exide Matrix DIN70 / MLDIN70',
                amaron: 'Amaron DIN70 (DURO48 EFB LN3)',
                note: 'Heavy-duty DIN70 / LN3 battery for 2.0L Kryotec Diesel SUVs.'
            }
        ]
    },
    {
        id: 'honda-city',
        category: 'Car',
        make: 'Honda',
        name: 'Honda City',
        aliases: ['city', 'honda city', 'sedan'],
        variants: [
            {
                label: 'Petrol (Standard)',
                specCode: '38B20L',
                ah: '35Ah',
                exide: 'Exide Mileage 38B20L',
                amaron: 'Amaron FLO 38B20L',
                note: 'Standard 38B20L fitment for classic and non-ISS Honda City.'
            },
            {
                label: 'Newer CVT / ISS',
                specCode: 'DIN45 / N55 EFB',
                ah: '45Ah',
                exide: 'Exide DIN45',
                amaron: 'Amaron DIN45 EFB',
                note: 'DIN45 / EFB layout for newer 5th-gen and e:HEV/CVT trims.'
            }
        ]
    },
    {
        id: 'honda-amaze',
        category: 'Car',
        make: 'Honda',
        name: 'Honda Amaze',
        aliases: ['amaze', 'honda amaze', 'honda'],
        variants: [
            {
                label: 'Petrol',
                specCode: '38B20L',
                ah: '35Ah',
                exide: 'Exide Mileage MI35L',
                amaron: 'Amaron FLO 38B20L',
                note: 'Standard 35Ah 38B20L battery for i-VTEC Petrol Amaze.'
            },
            {
                label: 'Diesel',
                specCode: '40LBH / MT45L',
                ah: '45Ah',
                exide: 'Exide Matrix MT45L',
                amaron: 'Amaron FLO 40LBH',
                note: 'Upgraded 45Ah cranking power for i-DTEC Diesel Amaze.'
            }
        ]
    },
    {
        id: 'toyota-innova',
        category: 'Car',
        make: 'Toyota',
        name: 'Toyota Innova / Crysta / Hycross',
        aliases: ['innova', 'crysta', 'hycross', 'toyota'],
        variants: [
            {
                label: 'Petrol / Hycross Hybrid',
                specCode: 'DIN60 / DIN65',
                ah: '60Ah–65Ah',
                exide: 'Exide Matrix DIN60',
                amaron: 'Amaron FLO DIN60',
                note: 'DIN60 / DIN65 spec for Petrol and Hycross models.'
            },
            {
                label: 'Diesel (Crysta / Standard)',
                specCode: 'DIN70 / DIN80',
                ah: '70Ah–80Ah',
                exide: 'Exide DIN70 / DIN85',
                amaron: 'Amaron DIN70 / DIN80 (580112073)',
                note: 'Heavy-duty 70–80Ah DIN battery for 2.4L/2.8L Diesel Innova Crysta.'
            }
        ]
    },
    {
        id: 'toyota-fortuner',
        category: 'Car',
        make: 'Toyota',
        name: 'Toyota Fortuner',
        aliases: ['fortuner', 'toyota', 'suv'],
        variants: [
            {
                label: 'Petrol',
                specCode: 'DIN60',
                ah: '60Ah',
                exide: 'Exide Matrix DIN60',
                amaron: 'Amaron FLO DIN60',
                note: 'DIN60 battery for Petrol 2.7L Fortuner.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN70 / DIN80 / 105D31L',
                ah: '70Ah–85Ah',
                exide: 'Exide DIN70 / DIN80',
                amaron: 'Amaron DIN70 / DIN80',
                note: 'High-CCA 70–85Ah battery (earlier gen uses 105D31L JIS).'
            }
        ]
    },
    {
        id: 'kia-seltos',
        category: 'Car',
        make: 'Kia',
        name: 'Kia Seltos',
        aliases: ['seltos', 'kia'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN50 / DIN60',
                ah: '50Ah–60Ah',
                exide: 'Exide MLDIN50 / MLDIN60',
                amaron: 'Amaron DIN50 / DIN60',
                note: 'DIN50 for NA Petrol; DIN60/DIN70 for Turbo & CRDi Diesel trims.'
            }
        ]
    },
    {
        id: 'kia-sonet',
        category: 'Car',
        make: 'Kia',
        name: 'Kia Sonet',
        aliases: ['sonet', 'kia'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN45 / DIN50',
                ah: '45Ah–50Ah',
                exide: 'Exide DIN45 / DIN50',
                amaron: 'Amaron DIN45 / DIN50 (EFB for ISS)',
                note: 'Check Start-Stop EFB requirement on newer iMT / Diesel Sonet models.'
            }
        ]
    },
    {
        id: 'mahindra-bolero',
        category: 'Car',
        make: 'Mahindra',
        name: 'Mahindra Bolero / Neo',
        aliases: ['bolero', 'mahindra bolero', 'mahindra'],
        variants: [
            {
                label: 'Diesel',
                specCode: '105D31R',
                ah: '80Ah–90Ah',
                exide: 'Exide Epiq / Mileage EEEP105D31R',
                amaron: 'Amaron Black / FLO 105D31R',
                note: 'Reverse-polarity (R) heavy-duty 105D31R battery for Bolero Diesel.'
            }
        ]
    },
    {
        id: 'mahindra-scorpio',
        category: 'Car',
        make: 'Mahindra',
        name: 'Mahindra Scorpio / Scorpio-N',
        aliases: ['scorpio', 'scorpio n', 'mahindra'],
        variants: [
            {
                label: 'Scorpio Classic Diesel',
                specCode: '105D26R / 105D31R',
                ah: '72Ah–90Ah',
                exide: 'Exide 105D26R / 105D31R',
                amaron: 'Amaron 105D26R / 105D31R',
                note: 'Right-hand reverse polarity JIS block for Scorpio Classic.'
            },
            {
                label: 'Scorpio-N',
                specCode: 'DIN70 / DIN80',
                ah: '70Ah–80Ah',
                exide: 'Exide Matrix DIN70 / DIN80',
                amaron: 'Amaron DIN70 / DIN80',
                note: 'DIN70/DIN80 battery for newer Scorpio-N mHawk & mStallion trims.'
            }
        ]
    },
    {
        id: 'mahindra-xuv300',
        category: 'Car',
        make: 'Mahindra',
        name: 'Mahindra XUV300 / XUV 3XO',
        aliases: ['xuv300', '3xo', 'xuv 3xo', 'mahindra'],
        variants: [
            {
                label: 'Petrol',
                specCode: 'DIN45',
                ah: '45Ah',
                exide: 'Exide Mileage DIN44LH / DIN45',
                amaron: 'Amaron FLO DIN45 (545106036)',
                note: 'DIN45 45Ah fitment for Petrol XUV300 / 3XO.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN66 / DIN70',
                ah: '65Ah–70Ah',
                exide: 'Exide Matrix DIN70',
                amaron: 'Amaron DIN70 / DIN66',
                note: 'DIN66/DIN70 high-torque battery for Diesel XUV300 / 3XO.'
            }
        ]
    },
    {
        id: 'mahindra-xuv500-700',
        category: 'Car',
        make: 'Mahindra',
        name: 'Mahindra XUV500 / XUV700',
        aliases: ['xuv500', 'xuv700', 'mahindra'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN70 / DIN80',
                ah: '70Ah–80Ah',
                exide: 'Exide MLDIN70 / MLDIN80',
                amaron: 'Amaron DIN70 / DIN80 (DURO48 EFB)',
                note: 'EFB DIN70/DIN80 recommended for XUV700 electronics and Start-Stop.'
            }
        ]
    },
    {
        id: 'mahindra-thar',
        category: 'Car',
        make: 'Mahindra',
        name: 'Mahindra Thar',
        aliases: ['thar', 'mahindra'],
        variants: [
            {
                label: 'Petrol / Diesel',
                specCode: 'DIN60 / DIN70',
                ah: '60Ah–70Ah',
                exide: 'Exide MLDIN60 / MLDIN70',
                amaron: 'Amaron DIN60 / DIN70',
                note: 'DIN60 for Petrol Thar; DIN70 heavy-crank fitment for Diesel Thar.'
            }
        ]
    },
    {
        id: 'vw-polo-virtus',
        category: 'Car',
        make: 'VW / Skoda',
        name: 'VW Polo / Virtus / Skoda Kushaq',
        aliases: ['polo', 'virtus', 'kushaq', 'slavia', 'volkswagen', 'skoda'],
        variants: [
            {
                label: 'VW Polo (1.2L / 1.0 TSI)',
                specCode: 'DIN45 / DIN50',
                ah: '44Ah–50Ah',
                exide: 'Exide Mileage DIN44LH / DIN50',
                amaron: 'Amaron FLO DIN45 / DIN50',
                note: 'Strict European DIN recessed-post fitment for VW Polo.'
            },
            {
                label: 'Virtus / Kushaq / Slavia',
                specCode: 'DIN60',
                ah: '60Ah',
                exide: 'Exide Mileage DIN60',
                amaron: 'Amaron FLO DIN60 (560106059)',
                note: 'DIN60 60Ah battery built for MQB-A0-IN 1.0/1.5 TSI platforms.'
            }
        ]
    },
    {
        id: 'mg-hector',
        category: 'Car',
        make: 'MG',
        name: 'MG Hector',
        aliases: ['hector', 'mg hector', 'mg'],
        variants: [
            {
                label: 'Petrol / Diesel / Hybrid',
                specCode: 'DIN60 / DIN70',
                ah: '60Ah–70Ah',
                exide: 'Exide Matrix DIN60 / DIN70',
                amaron: 'Amaron DIN60 / DIN70',
                note: 'DIN60 for Petrol; DIN70 for Diesel and Hybrid Hector variants.'
            }
        ]
    },

    // ==================== 2-WHEELERS ====================
    {
        id: 'honda-activa',
        category: '2-wheeler',
        make: 'Honda',
        name: 'Honda Activa (3G / 4G / 5G / 6G / 125)',
        aliases: ['activa', 'activa 6g', 'activa 5g', 'activa 125', 'scooter', 'honda'],
        variants: [
            {
                label: 'Electric Start (TZ4 / TZ5)',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ4L / APBTZ5L',
                note: 'Check model year (3G–5G vs 6G/125) for TZ4 vs TZ5 tray fitment.'
            }
        ]
    },
    {
        id: 'honda-dio',
        category: '2-wheeler',
        make: 'Honda',
        name: 'Honda Dio',
        aliases: ['dio', 'honda dio', 'scooter'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ4',
                ah: '3Ah–4Ah VRLA',
                exide: 'Exide Xplore XLTZ4',
                amaron: 'Amaron Pro Rider APBTZ4L / APBTZ4A',
                note: 'Factory-sealed maintenance-free TZ4 battery for Honda Dio.'
            }
        ]
    },
    {
        id: 'honda-shine',
        category: '2-wheeler',
        make: 'Honda',
        name: 'Honda CB Shine / SP 125',
        aliases: ['shine', 'cb shine', 'sp 125', 'sp125', 'honda'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ4L / APBTZ5L',
                note: 'Matches CB Shine 125 and SP 125 BS4/BS6 Electric Start.'
            }
        ]
    },
    {
        id: 'honda-unicorn',
        category: '2-wheeler',
        make: 'Honda',
        name: 'Honda Unicorn 150 / 160',
        aliases: ['unicorn', 'honda unicorn'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: '5Ah sealed AGM fitment for Unicorn 150 and 160.'
            }
        ]
    },
    {
        id: 'honda-cb350',
        category: '2-wheeler',
        make: 'Honda',
        name: "Honda H'ness CB350 / RS",
        aliases: ['cb350', 'hness', 'highness', 'honda'],
        variants: [
            {
                label: 'All Variants',
                specCode: 'TZ7',
                ah: '6Ah–7Ah VRLA',
                exide: 'Exide Xplore XLTZ7',
                amaron: 'Amaron Pro Rider APBTZ7L',
                note: '6–7Ah high-cranking VRLA battery for 350cc single-cylinder engine.'
            }
        ]
    },
    {
        id: 'hero-splendor',
        category: '2-wheeler',
        make: 'Hero',
        name: 'Hero Splendor Plus / Pro / iSmart',
        aliases: ['splendor', 'splendor plus', 'ismart', 'hero'],
        variants: [
            {
                label: 'Electric Start (ES)',
                specCode: 'TZ4',
                ah: '4Ah VRLA',
                exide: 'Exide Xplore XLTZ4A',
                amaron: 'Amaron Pro Rider APBTZ4L',
                note: 'Spill-proof 4Ah VRLA battery for Hero Splendor self-start models.'
            }
        ]
    },
    {
        id: 'hero-hf-deluxe',
        category: '2-wheeler',
        make: 'Hero',
        name: 'Hero HF Deluxe',
        aliases: ['hf deluxe', 'deluxe', 'hero'],
        variants: [
            {
                label: 'Electric Start (ES)',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ4A / APBTZ5L',
                note: '4Ah maintenance-free fitment for Hero HF Deluxe ES.'
            }
        ]
    },
    {
        id: 'hero-passion-glamour',
        category: '2-wheeler',
        make: 'Hero',
        name: 'Hero Passion Pro / Glamour',
        aliases: ['passion', 'passion pro', 'glamour', 'hero'],
        variants: [
            {
                label: 'Electric Start (ES / Fi)',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ4A / APBTX50',
                note: 'Verify BS4 vs BS6/Xtec box height before installation.'
            }
        ]
    },
    {
        id: 'suzuki-access',
        category: '2-wheeler',
        make: 'Suzuki',
        name: 'Suzuki Access 125',
        aliases: ['access', 'access 125', 'suzuki', 'scooter'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ4',
                ah: '4Ah VRLA',
                exide: 'Exide Xplore XLTZ4A',
                amaron: 'Amaron Pro Rider APBTZ4L',
                note: 'Compact sealed TZ4 fitment for Suzuki Access 125.'
            }
        ]
    },
    {
        id: 'suzuki-burgman',
        category: '2-wheeler',
        make: 'Suzuki',
        name: 'Suzuki Burgman Street 125',
        aliases: ['burgman', 'suzuki'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTX50',
                note: '5Ah VRLA battery for Suzuki Burgman Street 125.'
            }
        ]
    },
    {
        id: 'suzuki-gixxer',
        category: '2-wheeler',
        make: 'Suzuki',
        name: 'Suzuki Gixxer 150 / 250 / SF',
        aliases: ['gixxer', 'gixxer sf', 'suzuki'],
        variants: [
            {
                label: '150cc / SF 150',
                specCode: 'TZ4',
                ah: '3Ah–4Ah VRLA',
                exide: 'Exide Xplore XLTZ4',
                amaron: 'Amaron Pro Rider APBTZ4L',
                note: 'Standard TZ4 fitment for 150cc Gixxer models.'
            },
            {
                label: '250cc / SF 250',
                specCode: 'TZ7',
                ah: '6Ah–7Ah VRLA',
                exide: 'Exide Xplore XLTZ7',
                amaron: 'Amaron Pro Rider APBTZ7L',
                note: 'Higher 7Ah cranking fitment for 250cc oil-cooled Gixxer.'
            }
        ]
    },
    {
        id: 'tvs-jupiter',
        category: '2-wheeler',
        make: 'TVS',
        name: 'TVS Jupiter 110 / 125',
        aliases: ['jupiter', 'tvs jupiter', 'scooter'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: 'Sealed maintenance-free battery for TVS Jupiter 110 and 125.'
            }
        ]
    },
    {
        id: 'tvs-ntorq',
        category: '2-wheeler',
        make: 'TVS',
        name: 'TVS Ntorq 125',
        aliases: ['ntorq', 'ntorq 125', 'tvs', 'scooter'],
        variants: [
            {
                label: 'All Variants (BS4 / BS6)',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTX50 / 12APBTX50',
                note: '5Ah sealed AGM battery supporting digital console & SmartXonnect.'
            }
        ]
    },
    {
        id: 'tvs-raider',
        category: '2-wheeler',
        make: 'TVS',
        name: 'TVS Raider 125',
        aliases: ['raider', 'tvs raider', 'tvs'],
        variants: [
            {
                label: 'Electric Start',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah VRLA',
                exide: 'Exide Xplore XLTZ4A / XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ4A / APBTZ5L',
                note: '4Ah maintenance-free fitment for TVS Raider 125.'
            }
        ]
    },
    {
        id: 'tvs-xl100-scooty',
        category: '2-wheeler',
        make: 'TVS',
        name: 'TVS XL100 / Scooty Pep+',
        aliases: ['xl100', 'xl 100', 'scooty pep', 'scooty', 'tvs'],
        variants: [
            {
                label: 'Electric Start',
                specCode: '12XL5L / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore 12XL5L-B',
                amaron: 'Amaron Pro Rider 12APBTX50',
                note: '5Ah factory-charged battery for TVS XL100 ES and Scooty Pep+.'
            }
        ]
    },
    {
        id: 'tvs-apache',
        category: '2-wheeler',
        make: 'TVS',
        name: 'TVS Apache RTR 160 / 180 / 200',
        aliases: ['apache', 'rtr 160', 'rtr 200', 'tvs'],
        variants: [
            {
                label: 'RTR 160 / 180',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: 'Standard 5Ah VRLA battery for Apache RTR 160 & 180.'
            },
            {
                label: 'RTR 200 4V',
                specCode: 'TZ9',
                ah: '8Ah–9Ah VRLA',
                exide: 'Exide Xplore XLTZ9',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: 'High-cranking TZ9 battery for Apache RTR 200 4V.'
            }
        ]
    },
    {
        id: 'bajaj-pulsar',
        category: '2-wheeler',
        make: 'Bajaj',
        name: 'Bajaj Pulsar 150 / 180 / 220F / NS',
        aliases: ['pulsar', 'pulsar 150', 'pulsar 220', 'ns200', 'rs200', 'bajaj'],
        variants: [
            {
                label: 'Pulsar 150 (Standard)',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: '5Ah VRLA fitment for standard Pulsar 150 models.'
            },
            {
                label: '180 / 220F / NS200 / RS200',
                specCode: 'TZ9',
                ah: '8Ah–9Ah VRLA',
                exide: 'Exide Xplore XLTZ9',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: 'Heavy 8–9Ah TZ9 battery for twin-projector & liquid-cooled Pulsars.'
            }
        ]
    },
    {
        id: 'bajaj-platina-ct100',
        category: '2-wheeler',
        make: 'Bajaj',
        name: 'Bajaj Platina / CT100 (ES)',
        aliases: ['platina', 'ct100', 'ct 100', 'bajaj'],
        variants: [
            {
                label: 'Platina 100 / 110 (ES)',
                specCode: 'TZ4',
                ah: '3Ah–4Ah VRLA',
                exide: 'Exide Xplore XLTZ4A',
                amaron: 'Amaron Pro Rider APBTZ4A',
                note: 'Compact TZ4 fitment for Bajaj Platina Electric Start.'
            },
            {
                label: 'CT100 (ES)',
                specCode: 'TZ5 / 12XL5L',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore 12XL5L-B / XLTZ5',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: '5Ah VRLA fitment for Bajaj CT100 Electric Start variants.'
            }
        ]
    },
    {
        id: 'bajaj-avenger-dominar',
        category: '2-wheeler',
        make: 'Bajaj',
        name: 'Bajaj Avenger / Dominar 250 & 400',
        aliases: ['avenger', 'dominar', 'dominar 400', 'bajaj'],
        variants: [
            {
                label: 'Avenger / Dominar',
                specCode: 'TZ9',
                ah: '8Ah–9Ah VRLA',
                exide: 'Exide Xplore XLTZ9 / 12XL9-B',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: '8–9Ah high-cranking battery for cruiser & touring Bajaj models.'
            }
        ]
    },
    {
        id: 'yamaha-fz-r15-mt15',
        category: '2-wheeler',
        make: 'Yamaha',
        name: 'Yamaha FZ / R15 / MT-15',
        aliases: ['fz', 'fzs', 'r15', 'mt15', 'mt-15', 'yamaha'],
        variants: [
            {
                label: 'All Electric Start Variants',
                specCode: 'TZ4 / TZ5',
                ah: '4Ah–5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTZ5L',
                note: 'Lightweight 5Ah sealed AGM battery for Yamaha street & sport bikes.'
            }
        ]
    },
    {
        id: 'yamaha-fascino-rayzr',
        category: '2-wheeler',
        make: 'Yamaha',
        name: 'Yamaha Fascino / RayZR 125',
        aliases: ['fascino', 'rayzr', 'ray zr', 'yamaha', 'scooter'],
        variants: [
            {
                label: 'Fi / Hybrid 125',
                specCode: 'TZ5',
                ah: '5Ah VRLA',
                exide: 'Exide Xplore XLTZ5A',
                amaron: 'Amaron Pro Rider APBTX50 / 12APBTX50',
                note: '5Ah VRLA battery supporting Yamaha Hybrid Smart Motor Generator.'
            }
        ]
    },
    {
        id: 'royal-enfield-350',
        category: '2-wheeler',
        make: 'Royal Enfield',
        name: 'Royal Enfield Classic / Bullet / Meteor 350',
        aliases: ['classic 350', 'royal enfield', 'bullet', 'meteor', 'hunter 350', 're'],
        variants: [
            {
                label: 'Newer BS6 / J-Series (Meteor, Reborn)',
                specCode: 'TZ9',
                ah: '8Ah–9Ah VRLA',
                exide: 'Exide Xplore XLTZ9',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: 'TZ9 8Ah VRLA fitment for newer BS6 / J-Series 350cc models.'
            },
            {
                label: 'Pre-BS6 / UCE (14Ah)',
                specCode: 'TZ14 / 14L-A2',
                ah: '14Ah VRLA',
                exide: 'Exide Xplore 12XL14L-A2 / XLTZ14',
                amaron: 'Amaron Pro Rider APBTZ14R',
                note: 'Heavy 14Ah battery for earlier UCE Classic/Bullet 350 electric start.'
            }
        ]
    },
    {
        id: 'royal-enfield-himalayan',
        category: '2-wheeler',
        make: 'Royal Enfield',
        name: 'Royal Enfield Himalayan 411 / 450',
        aliases: ['himalayan', 'himalayan 450', 'royal enfield'],
        variants: [
            {
                label: '411cc / 450cc',
                specCode: 'TZ9',
                ah: '8Ah–9Ah VRLA',
                exide: 'Exide Xplore 12XL9-B / XLTZ9',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: 'High-vibration resistant TZ9 VRLA battery for adventure touring.'
            }
        ]
    },
    {
        id: 'ktm-duke',
        category: '2-wheeler',
        make: 'KTM',
        name: 'KTM Duke 200 / 250 / 390',
        aliases: ['ktm', 'duke', 'duke 200', 'duke 390', 'rc'],
        variants: [
            {
                label: '200cc / 250cc / 390cc',
                specCode: 'TZ9',
                ah: '8Ah VRLA',
                exide: 'Exide Xplore XLTZ9',
                amaron: 'Amaron Pro Rider APBTZ9R',
                note: '8Ah TZ9 battery engineered for high-compression fuel-injected KTM engines.'
            }
        ]
    },

    // ==================== COMMERCIAL & AGRI ====================
    {
        id: 'tata-ace',
        category: 'Commercial',
        make: 'Tata',
        name: 'Tata Ace (Diesel / Mint / Zip / Mega)',
        aliases: ['tata ace', 'ace', 'chota hathi', 'tata'],
        variants: [
            {
                label: 'Diesel / Petrol / CNG',
                specCode: '38B20L / 40L',
                ah: '35Ah–40Ah',
                exide: 'Exide Ride RIDE35L / Eko EKO40L',
                amaron: 'Amaron Flo / Black BL0040LMF',
                note: '35–40Ah commercial fitment built for frequent urban delivery stops.'
            }
        ]
    },
    {
        id: 'tata-intra',
        category: 'Commercial',
        make: 'Tata',
        name: 'Tata Intra / Super Ace',
        aliases: ['intra', 'super ace', 'tata intra', 'pickup'],
        variants: [
            {
                label: 'Petrol / CNG',
                specCode: '38B20R/L',
                ah: '35Ah–50Ah',
                exide: 'Exide Mileage 38B20L / DIN50',
                amaron: 'Amaron Hi-Life / Black 38B20L',
                note: 'Verify Left vs Right terminal layout on Petrol/CNG Intra variants.'
            },
            {
                label: 'Diesel',
                specCode: 'DIN65 / DIN74',
                ah: '65Ah–88Ah',
                exide: 'Exide Mileage / Xpress DIN65',
                amaron: 'Amaron DIN65 / DIN74',
                note: 'Heavy-duty 65–88Ah capacity for Diesel Intra & Super Ace.'
            }
        ]
    },
    {
        id: 'maruti-super-carry',
        category: 'Commercial',
        make: 'Maruti Suzuki',
        name: 'Maruti Super Carry',
        aliases: ['super carry', 'carry', 'maruti'],
        variants: [
            {
                label: 'CNG / Petrol',
                specCode: '38B20L / 40L',
                ah: '35Ah–40Ah',
                exide: 'Exide Mileage ML38B20L',
                amaron: 'Amaron Black BL040LMF / 38B20L',
                note: '35–40Ah compact commercial fitment for Maruti Super Carry.'
            }
        ]
    },
    {
        id: 'mahindra-bolero-pickup',
        category: 'Commercial',
        make: 'Mahindra',
        name: 'Mahindra Bolero Pik-Up',
        aliases: ['pickup', 'pik-up', 'bolero pickup', 'mahindra'],
        variants: [
            {
                label: 'Diesel',
                specCode: '95D26R / 105D26R',
                ah: '65Ah–72Ah',
                exide: 'Exide Eezy EY700 / Gold 95D26R',
                amaron: 'Amaron Black BL0070RMF / 105D26R',
                note: 'Right-terminal 65–72Ah heavy commercial battery for Bolero Pik-Up.'
            }
        ]
    },
    {
        id: 'ashok-leyland-dost',
        category: 'Commercial',
        make: 'Ashok Leyland',
        name: 'Ashok Leyland Dost (Strong / Xpress)',
        aliases: ['dost', 'bada dost', 'ashok leyland', 'leyland'],
        variants: [
            {
                label: 'Diesel / CNG',
                specCode: '95D26R',
                ah: '65Ah–70Ah',
                exide: 'Exide Eezy EGRID700 / Gold 65R',
                amaron: 'Amaron Black BL0060RMF / 95D26R',
                note: '65–70Ah right-hand layout for Ashok Leyland Dost LCVs.'
            }
        ]
    },
    {
        id: 'eicher-407',
        category: 'Commercial',
        make: 'Eicher / Tata',
        name: 'Eicher / Tata 407 Light Truck',
        aliases: ['407', 'eicher 407', 'tata 407', 'truck'],
        variants: [
            {
                label: 'Heavy Duty 12V',
                specCode: 'N100 / E41R',
                ah: '88Ah–100Ah',
                exide: 'Exide Xpress XP1000 (100Ah)',
                amaron: 'Amaron Hi-Way NT650H29R / NT700E41R',
                note: '90–100Ah commercial fleet battery built for rough highway vibration.'
            }
        ]
    },
    {
        id: 'bajaj-re-auto',
        category: 'Commercial',
        make: 'Bajaj',
        name: 'Bajaj RE Auto Rickshaw',
        aliases: ['auto', 'bajaj re', 'rickshaw', 'three wheeler'],
        variants: [
            {
                label: 'CNG / Petrol / LPG',
                specCode: '30R / 35R',
                ah: '30Ah–35Ah',
                exide: 'Exide Three-Wheeler 30–35Ah',
                amaron: 'Amaron Black BL0030RMF / BL300RMF',
                note: 'Stop-start durable 30–35Ah battery tailored for 3-wheelers.'
            }
        ]
    },
    {
        id: 'piaggio-ape',
        category: 'Commercial',
        make: 'Piaggio',
        name: 'Piaggio Ape (Auto / Cargo)',
        aliases: ['ape', 'piaggio', 'auto', 'cargo'],
        variants: [
            {
                label: 'Diesel / CNG',
                specCode: 'EKO50L / EKO60L',
                ah: '45Ah–60Ah',
                exide: 'Exide Eko EKO50L / EKO60L',
                amaron: 'Amaron Black BL0050LS / BL500LS',
                note: '45–60Ah fitment (verify Ape City vs Xtra LD terminal orientation).'
            }
        ]
    },
    {
        id: 'mahindra-575-tractor',
        category: 'Commercial',
        make: 'Mahindra',
        name: 'Mahindra 575 DI Tractor',
        aliases: ['tractor', '575', 'mahindra tractor'],
        variants: [
            {
                label: 'Agricultural Diesel',
                specCode: '80Ah–88Ah Heavy Duty',
                ah: '75Ah–88Ah',
                exide: 'Exide Jai Kisan / Xpress 80–88Ah',
                amaron: 'Amaron Hi-Way / Black BL800RMF',
                note: 'High-vibration agricultural tractor battery built for field duty.'
            }
        ]
    },
    {
        id: 'swaraj-744-tractor',
        category: 'Commercial',
        make: 'Swaraj',
        name: 'Swaraj 744 FE Tractor',
        aliases: ['swaraj', '744', 'tractor'],
        variants: [
            {
                label: 'Agricultural Diesel',
                specCode: '88D31L / 80Ah–88Ah',
                ah: '75Ah–88Ah',
                exide: 'Exide Jai Kisan / SF Tractor 75–88Ah',
                amaron: 'Amaron Black BL880D31L / BL800RMF',
                note: 'Heavy 75–88Ah agricultural battery with dust & shock protection.'
            }
        ]
    },

    // ==================== HOME INVERTER ====================
    {
        id: 'inverter-1-2-bhk',
        category: 'Home inverter',
        make: 'Home Backup',
        name: '1–2 BHK Light Backup (700VA–900VA)',
        aliases: ['1 bhk', '2 bhk', 'inverter', '700va', '900va', 'small home'],
        variants: [
            {
                label: 'Fans, LED Lights, Wi-Fi & TV (3.5–5 hrs)',
                specCode: '120Ah–150Ah C20',
                ah: '120Ah–150Ah',
                exide: 'Exide InvaTubular IT500 (150Ah)',
                amaron: 'Amaron Current CR 1500 (150Ah)',
                luminous: 'Luminous Red Charge RC 15000 / RC 18000',
                note: 'Supports ~500–750W load cleanly on a single 12V inverter setup.'
            }
        ]
    },
    {
        id: 'inverter-2-3-bhk',
        category: 'Home inverter',
        make: 'Home Backup',
        name: '2–3 BHK Standard Home (900VA–1100VA)',
        aliases: ['2 bhk', '3 bhk', '150ah', 'red charge', 'invatubular', 'inverter'],
        variants: [
            {
                label: '3–4 Fans, Lights, TV, Wi-Fi & Cooler (3–4.5 hrs)',
                specCode: '150Ah Tall Tubular',
                ah: '150Ah',
                exide: 'Exide InvaTubular IT500 (150Ah)',
                amaron: 'Amaron Current CR 1500 (150Ah)',
                luminous: 'Luminous Red Charge RC 18000 (150Ah)',
                note: 'India’s most popular 12V tall tubular size for everyday home backup.'
            }
        ]
    },
    {
        id: 'inverter-large-home',
        category: 'Home inverter',
        make: 'Home Backup',
        name: '3+ BHK Home + Refrigerator (1100VA–1400VA)',
        aliases: ['3 bhk', '4 bhk', '180ah', 'fridge', 'refrigerator', 'inverter'],
        variants: [
            {
                label: '4 Fans, 6 Lights, TV, Wi-Fi & Fridge (3.5–5 hrs)',
                specCode: '180Ah Tall Tubular',
                ah: '180Ah',
                exide: 'Exide InvaTubular / InstaBrite 180Ah',
                amaron: 'Amaron Current CR 1800 (180Ah)',
                luminous: 'Luminous Red Charge RC 24000 (180Ah)',
                note: 'Extra 180Ah reserve handles longer outages and single/double-door fridge load.'
            }
        ]
    },
    {
        id: 'inverter-shop-office',
        category: 'Home inverter',
        make: 'Home Backup',
        name: 'Large Duplex / Shop / Office (1400VA–2000VA)',
        aliases: ['shop', 'office', '200ah', '24v', 'dual battery', 'duplex', 'inverter'],
        variants: [
            {
                label: 'High Load / Long Backup (200Ah Single or 24V Dual)',
                specCode: '200Ah Tall Tubular',
                ah: '200Ah',
                exide: 'Exide InvaTubular IT750 (200Ah)',
                amaron: 'Amaron Current / Tall Tubular 200Ah',
                luminous: 'Luminous Red Charge RC 25000 (200Ah)',
                note: '1500VA–2000VA inverters typically run on a 24V system (2 × 12V batteries).'
            }
        ]
    }
];

export const quickPickIds = {
    Car: ['maruti-swift', 'hyundai-creta', 'toyota-innova', 'maruti-baleno', 'tata-nexon', 'maruti-wagonr'],
    '2-wheeler': ['honda-activa', 'hero-splendor', 'royal-enfield-350', 'bajaj-pulsar', 'suzuki-access', 'tvs-apache'],
    Commercial: ['tata-ace', 'mahindra-bolero-pickup', 'ashok-leyland-dost', 'bajaj-re-auto', 'eicher-407'],
    'Home inverter': ['inverter-1-2-bhk', 'inverter-2-3-bhk', 'inverter-large-home', 'inverter-shop-office']
};
