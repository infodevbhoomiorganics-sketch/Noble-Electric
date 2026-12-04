import { IMG } from '@/data/site';

export interface Service {
  /** e.g. "residential-electrical-services-los-angeles-ca" */
  path: string;
  /** e.g. "Residential Electrical Services" */
  name: string;
  /** Short card description. */
  blurb: string;
  /** Hero paragraph: what the service is in this business's context. */
  intro: string[];
  /** What the service covers. */
  covers: string[];
  /** Common problems that lead customers to call. */
  problems: string[];
  /** Who typically needs this service. */
  who: string[];
  /** What customers can expect when they call. */
  expect: string[];
  /** Unique safety note for the page. */
  safety: string;
  imageId: number;
  imageAlt: string;
  /** Paths of other services to interlink. */
  related: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    path: '/residential-electrical-services-los-angeles-ca',
    name: 'Residential Electrical Services',
    blurb:
      'Electrical repairs, troubleshooting, and upgrades for houses, condos, and apartments across Los Angeles.',
    intro: [
      'Your home depends on its electrical system every hour of the day, and when something stops working the way it should, you need an electrician who can find the cause and fix it properly. Noble Electric provides residential electrical services in Los Angeles, CA, covering repairs, troubleshooting, installations, and upgrades in houses, condominiums, and apartments.',
      'Los Angeles has an enormous range of housing stock, from early-1900s craftsman homes to postwar ranch houses and brand-new construction. Each era brings its own electrical characteristics, and our approach starts with understanding your specific system before recommending any work.',
    ],
    covers: [
      'Diagnosing and repairing dead circuits, flickering lights, and other electrical faults',
      'Installing and replacing outlets, switches, and fixtures',
      'Electrical panel upgrades and circuit additions for growing households',
      'Indoor and outdoor lighting installation, including recessed lighting',
      'Ongoing electrical maintenance and safety-focused inspections of accessible systems',
    ],
    problems: [
      'Outlets or switches that stop working or feel loose',
      'Lights that flicker when large appliances start',
      'Breakers that trip repeatedly on the same circuit',
      'Insufficient outlets in rooms that rely on power strips',
      'An electrical panel that feels hot, hums, or shows scorch marks',
    ],
    who: [
      'Homeowners planning renovations or additions that need new circuits',
      'Buyers and sellers who want an electrical evaluation during a real-estate transaction',
      'Landlords who need reliable electrical maintenance across rental units',
      'Anyone whose home has outgrown the electrical capacity it was built with',
    ],
    expect: [
      'A conversation by phone about what you are experiencing and what you want to accomplish',
      'A clear explanation of the likely cause before work begins',
      'A tidy work area and a walkthrough of the completed work',
      'Honest recommendations about what needs attention now and what can wait',
    ],
    safety:
      'Electrical work carries real risk. Never open a panel, outlet, or switch on your own, and call a professional if you notice burning smells, warm outlets, or sparking. If you ever suspect an immediate fire risk, leave the area and call emergency services first.',
    imageId: IMG.wiringRoom,
    imageAlt: 'Electrician working on residential wiring during a home electrical service call in Los Angeles, CA',
    related: [
      '/electrical-panel-upgrades-los-angeles-ca',
      '/electrical-outlet-repair-los-angeles-ca',
      '/lighting-repair-installation-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'Do you work on older Los Angeles homes?',
        a: 'Yes. Much of our residential electrical work involves homes with older wiring, panels, and fixtures. Every home is different, so we evaluate the actual system during the call and service visit before recommending any repairs or upgrades.',
      },
      {
        q: 'Can you add outlets to a room that only has one or two?',
        a: 'Adding outlets is a common residential request. Whether it is straightforward depends on how the room is wired and what the walls allow. Call (424) 512-2695 and describe the room so we can discuss the options.',
      },
      {
        q: 'How do I know if my electrical panel needs attention?',
        a: 'Warning signs include breakers that trip often, lights that dim when appliances start, a panel that is warm to the touch, or visible corrosion. Our electrical panel upgrade page covers this in more detail.',
      },
    ],
  },
  {
    path: '/commercial-electrical-services-los-angeles-ca',
    name: 'Commercial Electrical Services',
    blurb:
      'Electrical service for offices, retail spaces, and commercial properties throughout Los Angeles.',
    intro: [
      'Commercial properties put constant demands on their electrical systems, and downtime translates directly into lost productivity. Noble Electric provides commercial electrical services in Los Angeles, CA for offices, retail spaces, and other business properties, from troubleshooting outages to maintaining the lighting and circuits your operation depends on.',
      'Commercial electrical work is different from residential work: higher loads, three-phase equipment in many buildings, and code requirements that apply to spaces the public occupies. It calls for an electrician who works carefully and communicates clearly about what your building needs.',
    ],
    covers: [
      'Troubleshooting outages, dead circuits, and equipment faults in commercial spaces',
      'Lighting repair and replacement for offices, showrooms, and retail interiors',
      'Electrical maintenance to keep systems running reliably',
      'Circuit additions and electrical upgrades for changing floor plans and equipment',
      'Coordination with property managers on scheduled electrical work',
    ],
    problems: [
      'Lighting outages across part of a suite or sales floor',
      'Circuits that trip when specific equipment runs',
      'Outlets and switches damaged by daily wear',
      'Aging lighting systems that are costly to keep running',
      'Electrical capacity questions before a remodel or tenant improvement',
    ],
    who: [
      'Small and mid-sized businesses without in-house maintenance staff',
      'Property managers responsible for multi-tenant buildings',
      'Retailers and restaurants planning lighting updates or remodels',
      'Office tenants adding workstations, conference rooms, or equipment',
    ],
    expect: [
      'A phone conversation to understand the building, the problem, and any timing constraints',
      'Scheduling that respects your operating hours where possible',
      'Clear communication about what was found and what was done',
      'Documentation of the work for your property records',
    ],
    safety:
      'Commercial electrical systems can involve higher voltages and locked equipment. Keep untrained staff away from panels and electrical rooms, and leave all testing and repair to a qualified electrician.',
    imageId: IMG.commercial,
    imageAlt: 'Electrician installing electrical cables in a commercial building in Los Angeles, CA',
    related: [
      '/lighting-retrofitting-los-angeles-ca',
      '/electrical-maintenance-los-angeles-ca',
      '/residential-electrical-services-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'Do you serve businesses as well as homes?',
        a: 'Yes. Noble Electric works with both residential and commercial customers in Los Angeles. Call (424) 512-2695 and describe your property so we can confirm we are the right fit.',
      },
      {
        q: 'Can you work after hours so our business stays open?',
        a: 'It depends on the project and scheduling. Raise it during your call and we will tell you honestly what is possible for your situation.',
      },
      {
        q: 'What counts as commercial electrical maintenance?',
        a: 'It ranges from periodic lighting and device checks to inspecting panels and connections before problems develop. The right schedule depends on the size and age of your building.',
      },
    ],
  },
  {
    path: '/electrical-panel-upgrades-los-angeles-ca',
    name: 'Electrical Panel Upgrades',
    blurb:
      'Panel replacements and capacity upgrades for Los Angeles homes that have outgrown their electrical systems.',
    intro: [
      'The electrical panel is the heart of your property\u2019s electrical system, and many Los Angeles buildings are running on panels installed decades ago for a fraction of today\u2019s electrical demands. Noble Electric provides electrical panel upgrades in Los Angeles, CA, replacing undersized or aging panels with modern equipment that can safely support contemporary living.',
      'A panel upgrade is one of the most consequential electrical projects in a building, so it starts with an honest assessment: whether your current panel actually needs replacing, and what capacity makes sense for how you use the property.',
    ],
    covers: [
      'Evaluation of your existing panel, its capacity, and its condition',
      'Full panel replacement with modern circuit-breaker equipment',
      'Capacity upgrades, for example from 100 amps to 200 amps, where the utility service allows',
      'Correction of crowded, double-tapped, or poorly labeled panels',
      'Coordination of the permitting and utility aspects of the project',
    ],
    problems: [
      'Breakers that trip constantly, especially when several appliances run at once',
      'A panel that is warm, humming, or shows rust or scorching',
      'Fuse boxes or discontinued panel brands still in service',
      'Not enough breaker spaces for the circuits you need',
      'Plans for air conditioning, an electric range, or a remodel that will add load',
    ],
    who: [
      'Homeowners whose lights dim when major appliances start',
      'Buyers of older homes whose inspection flagged the panel',
      'Families adding rooms, appliances, or a home office with heavy equipment',
      'Property owners preparing a building for modern electrical expectations',
    ],
    expect: [
      'A phone discussion about your current panel and your goals',
      'An on-site evaluation before any commitment, because not every panel needs replacing',
      'A clear explanation of the proposed equipment and the scope of the work',
      'Power to the building will be off during part of the work, and we plan the schedule with you accordingly',
    ],
    safety:
      'A panel upgrade is never a do-it-yourself project. The panel side of your service remains energized even when the main breaker is off, and mistakes here can be fatal as well as destructive. Permits and inspections exist for your protection; do not accept work performed without them.',
    imageId: IMG.panel,
    imageAlt: 'Electrician working on the wiring of an electrical panel during an upgrade in Los Angeles, CA',
    related: [
      '/electrical-panel-conversions-los-angeles-ca',
      '/electrical-wiring-repair-los-angeles-ca',
      '/electrical-maintenance-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'How do I know what panel capacity my home needs?',
        a: 'It depends on the size of your home, your major appliances, and your plans. During the evaluation we calculate the expected load and recommend a capacity that fits, rather than a one-size-fits-all answer.',
      },
      {
        q: 'Does a panel upgrade require a permit in Los Angeles?',
        a: 'Panel replacements are permit-and-inspection work under the electrical code. We handle the process as part of the project and explain each step before we begin.',
      },
      {
        q: 'How long will my power be off?',
        a: 'The building will be without power during the portions of the work when circuits are moved to the new panel. The exact schedule depends on the project, and we discuss it with you during the call.',
      },
    ],
  },
  {
    path: '/electrical-panel-conversions-los-angeles-ca',
    name: 'Electrical Panel Conversions',
    blurb:
      'Converting older fuse boxes and outdated panels to modern circuit-breaker electrical systems.',
    intro: [
      'Many older Los Angeles properties still operate on fuse boxes or breaker panels from manufacturers that are no longer supported. An electrical panel conversion replaces that legacy equipment with a modern circuit-breaker system, bringing the distribution side of the building up to current expectations.',
      'A conversion is closely related to a panel upgrade but usually involves older equipment with additional considerations: wiring that dates from the original installation, circuits that were modified over decades, and spaces that were never designed for modern loads. It rewards careful evaluation and patient, methodical work.',
    ],
    covers: [
      'Evaluation of existing fuse boxes and legacy panels',
      'Conversion of fuse-based distribution to modern circuit breakers',
      'Assessment of existing branch circuits for compatibility with new equipment',
      'Labeling and organization of all circuits in the new panel',
      'Grounding and bonding updates within the scope of the conversion',
    ],
    problems: [
      'Blowing fuses and no practical way to add circuits',
      'A fuse box that no longer meets the demands of modern appliances',
      'Insurance or inspection findings that flag legacy electrical equipment',
      'Circuits that have been modified so many times that nobody knows what feeds what',
    ],
    who: [
      'Owners of pre-1960s homes still running original fuse boxes',
      'Buyers of older properties who want the electrical system modernized before moving in',
      'Landlords converting rental properties between tenancies',
    ],
    expect: [
      'A phone call to establish what equipment the building has now',
      'An on-site evaluation of the panel and the circuits it feeds',
      'A straightforward explanation of the conversion plan and what stays and what is replaced',
      'A scheduled power outage while the conversion is performed',
    ],
    safety:
      'Fuse boxes and legacy panels often hide non-standard wiring from decades of modifications. Do not remove fuses or open the panel to investigate; have a licensed electrician evaluate it.',
    imageId: IMG.fusebox,
    imageAlt: 'Electrician examining an older residential fuse box during a panel conversion assessment',
    related: [
      '/electrical-panel-upgrades-los-angeles-ca',
      '/electrical-wiring-repair-los-angeles-ca',
      '/residential-electrical-services-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'Is a conversion the same as an upgrade?',
        a: 'They overlap. A conversion specifically replaces legacy equipment such as fuse boxes with modern breakers; an upgrade may also increase the service capacity. Many projects are both, and we will explain which applies to your building.',
      },
      {
        q: 'Will the rest of my wiring need to be replaced too?',
        a: 'Not necessarily. Existing circuits are evaluated for condition and compatibility during the assessment, and we recommend work based on what we actually find rather than a blanket rule.',
      },
      {
        q: 'Can a converted panel handle modern appliances?',
        a: 'A conversion brings the panel itself to modern equipment, but total capacity depends on the utility service and the load calculation. We discuss the numbers with you during the evaluation.',
      },
    ],
  },
  {
    path: '/electrical-wiring-repair-los-angeles-ca',
    name: 'Electrical Wiring Repair',
    blurb:
      'Diagnosing and repairing faulty, damaged, or outdated wiring in Los Angeles homes and businesses.',
    intro: [
      'Wiring problems rarely announce themselves clearly. A dead outlet, a tripping breaker, or a faint burning smell can each trace back to wiring that has been damaged, spliced improperly, or simply worn out. Noble Electric provides electrical wiring repair in Los Angeles, CA, finding the real cause of electrical faults and repairing the wiring behind them.',
      'Because wiring runs inside walls, attics, and crawl spaces, accurate troubleshooting is the most important part of the job. Guesswork leads to unnecessary opening of walls or, worse, to a symptom being silenced while the fault remains.',
    ],
    covers: [
      'Systematic troubleshooting of dead circuits, intermittent faults, and unexplained trips',
      'Repair of damaged wiring found during renovations or inspections',
      'Correction of unsafe splices, exposed conductors, and junction box issues',
      'Repair and replacement of wiring runs where damage cannot be safely repaired in place',
      'Verification and testing after repair so the fault is confirmed fixed',
    ],
    problems: [
      'An outlet, room, or section of the property with no power',
      'Breakers that trip again and again without an obvious cause',
      'Visible damage: chewed conductors, burnt outlets, scorch marks near fixtures',
      'Buzzing from walls or switches, or lights that behave erratically',
      'Wiring disturbed by pests, water intrusion, or prior amateur repairs',
    ],
    who: [
      'Homeowners who have a specific fault they cannot trace',
      'Renovators who uncover old or damaged wiring behind walls',
      'Landlords responding to tenant reports of electrical problems',
      'Businesses with circuit faults affecting equipment or lighting',
    ],
    expect: [
      'A phone conversation to narrow down what is happening and when',
      'Methodical testing on site to locate the fault before any walls are opened',
      'A clear explanation of what was found and the repair options',
      'Testing after the repair to confirm everything is back to normal',
    ],
    safety:
      'If you smell burning, see smoke, or find a scorching outlet, treat it as urgent: shut off the affected breaker if the panel is safely accessible and call us, or call emergency services if there is any sign of fire. Never investigate wiring on your own.',
    imageId: IMG.wiring,
    imageAlt: 'Electrician trimming and preparing wiring during a repair job in Los Angeles, CA',
    related: [
      '/electrical-switch-repair-los-angeles-ca',
      '/electrical-outlet-repair-los-angeles-ca',
      '/electrical-panel-upgrades-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'How can you find a wiring fault without tearing open my walls?',
        a: 'Troubleshooting comes first. We test the circuit systematically to narrow the fault down before any opening is considered, and we explain what we expect to find before we cut anything.',
      },
      {
        q: 'My breaker keeps tripping. Is that a wiring problem?',
        a: 'It can be, but it can also be a failing appliance or an overloaded circuit. That is exactly why diagnosis comes before repair. Call (424) 512-2695 and we will help figure out what the pattern suggests.',
      },
      {
        q: 'Do you repair wiring in older homes?',
        a: 'Yes. Older wiring is a large part of electrical repair work in Los Angeles, and older systems are evaluated for condition and safety before any repair is made.',
      },
    ],
  },
  {
    path: '/electrical-switch-repair-los-angeles-ca',
    name: 'Electrical Switch Repair',
    blurb:
      'Repair and replacement of faulty light switches, dimmers, and wall controls in Los Angeles properties.',
    intro: [
      'A switch that clicks without results, feels warm, or works only part of the time is more than an annoyance; it is a connection that is not doing its job. Noble Electric provides electrical switch repair in Los Angeles, CA, repairing and replacing faulty switches, dimmers, and wall controls before small faults become bigger problems.',
      'Switch repair is often straightforward, but the cause is not always the switch itself. Sometimes the switch is fine and the problem is in the circuit, the fixture, or the wiring box behind it, which is why every repair starts with a proper diagnosis.',
    ],
    covers: [
      'Diagnosis of switches that do not work, work intermittently, or feel loose',
      'Replacement of worn or damaged switches with proper, code-compliant devices',
      'Dimmer repair and replacement, including matching dimmers to LED loads',
      'Three-way and multi-location switch troubleshooting',
      'Inspection of the wiring and box behind a failed switch',
    ],
    problems: [
      'A switch that clicks but does nothing',
      'Lights that flicker or respond only when the switch is held a certain way',
      'Switches that are warm to the touch, cracked, or sparking',
      'Dimmers that hum or that no longer work after an LED upgrade',
      'Switch plates that are loose or discolored',
    ],
    who: [
      'Homeowners tired of unreliable switches in high-use rooms',
      'Landlords replacing worn devices between tenants',
      'Anyone upgrading older toggle or push-button switches throughout a home',
      'Businesses with failing switches on lights or equipment',
    ],
    expect: [
      'A short phone conversation about which switch is affected and what it does',
      'A quick diagnosis on site, because the fault is not always the switch itself',
      'A proper replacement device matched to the circuit and the load',
      'A functional test of the switch and fixture before we leave',
    ],
    safety:
      'A warm or sparking switch should be treated seriously: stop using it and call an electrician. Do not remove switch plates or attempt repairs with the circuit energized.',
    imageId: IMG.switchboard,
    imageAlt: 'Electrical wiring and connections being inspected during a switch repair in Los Angeles, CA',
    related: [
      '/electrical-outlet-repair-los-angeles-ca',
      '/lighting-repair-installation-los-angeles-ca',
      '/electrical-wiring-repair-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'The switch works if I wiggle it. Is it broken?',
        a: 'That pattern usually points to a worn switch or a loose connection, both of which get worse with time. It is worth repairing promptly rather than waiting for it to fail completely.',
      },
      {
        q: 'My dimmer hums with LED bulbs. Can that be fixed?',
        a: 'Often, yes. Many dimmers are not designed for LED loads. We match the dimmer to the lighting you actually have, which usually solves the hum and flicker.',
      },
      {
        q: 'Can you replace all the old switches in my house?',
        a: 'Yes, replacing older switches room by room or all at once is a common request. Call (424) 512-2695 and tell us how many rooms are involved.',
      },
    ],
  },
  {
    path: '/electrical-outlet-repair-los-angeles-ca',
    name: 'Electrical Outlet and Socket Repair',
    blurb:
      'Repair and replacement of dead, loose, and damaged electrical outlets and receptacles across Los Angeles.',
    intro: [
      'Outlets are the most used devices in your electrical system, and they wear out, loosen, and fail. Noble Electric provides electrical outlet and socket repair in Los Angeles, CA, fixing dead receptacles, loose plugs, and damaged outlets and replacing them with properly installed modern devices.',
      'A failed outlet is sometimes just a worn receptacle, but it can also be a symptom of a loose connection or a circuit problem further upstream. We diagnose before we replace, so the same outlet does not fail again a month later.',
    ],
    covers: [
      'Diagnosis of dead outlets, including those that share a circuit with a tripped device',
      'Replacement of worn, loose, cracked, or discolored receptacles',
      'Repair of outlets where plugs will not stay seated',
      'GFCI outlet repair and replacement in kitchens, baths, and outdoor locations',
      'Adding or relocating outlets where the circuit and structure allow',
    ],
    problems: [
      'An outlet with no power even though the breaker is on',
      'Plugs that fall out of the receptacle or fit loosely',
      'Outlets that are cracked, scorched, or warm to the touch',
      'GFCI outlets that will not reset in kitchens or bathrooms',
      'Two-prong outlets that no longer suit modern equipment',
    ],
    who: [
      'Homeowners with outlets that stopped working',
      'Parents and pet owners replacing damaged receptacles',
      'Renters and landlords coordinating repairs between tenancies',
      'Anyone modernizing older two-prong or ungrounded outlets',
    ],
    expect: [
      'A phone conversation about which outlets are affected and since when',
      'On-site diagnosis to confirm whether the fault is the outlet, the circuit, or both',
      'A quality replacement device, installed with secure connections',
      'A test of the repaired outlet, and a check of its neighbors on the same circuit',
    ],
    safety:
      'Never use an outlet that is warm, discolored, or smells of burning, and do not plug anything into it until it has been inspected. Keep children away from damaged receptacles.',
    imageId: IMG.outletGloves,
    imageAlt: 'Electrician installing a replacement electrical outlet on a wall in Los Angeles, CA',
    related: [
      '/electrical-switch-repair-los-angeles-ca',
      '/electrical-wiring-repair-los-angeles-ca',
      '/residential-electrical-services-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'One outlet died but the breaker is on. What now?',
        a: 'Many dead outlets trace to a GFCI elsewhere in the house, a loose connection behind the receptacle, or a circuit fault. It is a common repair call, and diagnosis will tell us which it is.',
      },
      {
        q: 'Should old two-prong outlets be replaced?',
        a: 'In many cases they can be updated, and the right approach depends on whether the circuit is grounded. We evaluate the circuit and discuss the options during the visit.',
      },
      {
        q: 'My plug keeps falling out of the outlet. Is that dangerous?',
        a: 'Loose receptacles make poor contact, which generates heat over time. It is worth having the outlet replaced rather than living with it.',
      },
    ],
  },
  {
    path: '/lighting-repair-installation-los-angeles-ca',
    name: 'Lighting Repair and Installation',
    blurb:
      'Indoor and outdoor lighting repair, new fixture installation, and recessed lighting for Los Angeles properties.',
    intro: [
      'Lighting shapes how a property looks and how it works, and when fixtures fail it affects everything from kitchen tasks to curb appeal. Noble Electric provides lighting repair and installation in Los Angeles, CA, covering fixture repairs, new lighting installation, recessed lighting, and outdoor lighting for homes and businesses.',
      'Lighting work spans everything from replacing a failed fixture to wiring new locations where no light existed before. We handle both, and we are upfront about which category your project falls into before any work begins.',
    ],
    covers: [
      'Repair of fixtures that flicker, buzz, or have stopped working',
      'Installation of new fixtures in existing and new locations',
      'Recessed lighting layout and installation, including room additions and remodels',
      'Outdoor and security lighting installation and repair',
      'Troubleshooting of switching arrangements, including three-way and dimmed circuits',
    ],
    problems: [
      'A fixture that stopped working even with new bulbs',
      'Lights that flicker, hum, or dim on their own',
      'Rooms that are poorly lit or that rely on dated fixtures',
      'Outdoor lights that failed after weather or age',
      'Dark entries, stairways, or yards that need new lighting',
    ],
    who: [
      'Homeowners remodeling kitchens, baths, or living spaces',
      'Anyone replacing failing or dated fixtures throughout a home',
      'Businesses refreshing showroom, office, or patio lighting',
      'Property managers handling lighting repairs across units',
    ],
    expect: [
      'A phone conversation about the fixtures, the space, and the result you want',
      'An on-site look at the electrical situation before quoting new locations',
      'Clean installation with secure connections and tidy finishes',
      'A walkthrough of the completed lighting before we consider the job done',
    ],
    safety:
      'Ladders plus electricity is a poor combination for the untrained. Leave fixture replacement in high or hard-to-reach places, and any wiring work, to a professional electrician.',
    imageId: IMG.bulb,
    imageAlt: 'Electrician installing a new light fixture during a lighting installation in Los Angeles, CA',
    related: [
      '/lighting-retrofitting-los-angeles-ca',
      '/electrical-switch-repair-los-angeles-ca',
      '/electrical-wiring-repair-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'Can you install a light where there is none now?',
        a: 'Often, yes. New fixture locations need wiring, which depends on the structure and the circuit situation. Describe the room during your call and we will discuss what is involved.',
      },
      {
        q: 'My light flickers even with a new bulb. What causes that?',
        a: 'Loose connections, incompatible dimmers, or a failing fixture can all cause flicker. Diagnosis identifies which, so the repair fixes the cause rather than the symptom.',
      },
      {
        q: 'Do you install outdoor lighting?',
        a: 'Yes, subject to the specifics of the property. Outdoor lighting has its own requirements for weather protection, which we address as part of the installation.',
      },
    ],
  },
  {
    path: '/lighting-retrofitting-los-angeles-ca',
    name: 'Lighting Retrofitting',
    blurb:
      'Upgrading outdated lighting to efficient modern fixtures and lamps in Los Angeles homes and businesses.',
    intro: [
      'Lighting retrofitting replaces outdated lighting with modern, energy-efficient alternatives while making the most of the wiring and fixtures already in place. Noble Electric provides lighting retrofitting in Los Angeles, CA for homes and commercial spaces that are ready to move on from old incandescent and fluorescent lighting.',
      'A good retrofit is about more than swapping bulbs. It looks at how a space is actually used, then upgrades fixtures, controls, and switching so the lighting is efficient, comfortable, and reliable for years.',
    ],
    covers: [
      'Evaluation of existing fixtures, controls, and switching arrangements',
      'LED and efficient-fixture retrofits for interior spaces',
      'Retrofit of fluorescent and incandescent fixtures in commercial spaces',
      'Dimmer and control upgrades matched to modern lighting',
      'Rough-in corrections and device updates encountered during the retrofit',
    ],
    problems: [
      'High electric bills traced to outdated lighting',
      'Fluorescent fixtures that flicker, hum, or need constant tube replacement',
      'Lighting that is harsh, uneven, or simply unpleasant',
      'Frequent lamp and ballast failures across a building',
    ],
    who: [
      'Homeowners upgrading kitchens, baths, and living areas to LED lighting',
      'Offices and retail spaces replacing fluorescent troffers and dated fixtures',
      'Property managers planning efficiency improvements across multiple units',
    ],
    expect: [
      'A phone conversation about the space and the goals of the retrofit',
      'An evaluation of the existing fixtures and controls on site',
      'A retrofit plan matched to the space, with the tradeoffs explained plainly',
      'Installation with care for finishes, plus a walkthrough of the result',
    ],
    safety:
      'Some retrofit projects involve fluorescent fixtures with ballasts and, in older buildings, legacy wiring above ceilings. Keep these systems untouched until an electrician has evaluated them.',
    imageId: IMG.spots,
    imageAlt: 'Modern recessed lighting installed as part of a lighting retrofit in Los Angeles, CA',
    related: [
      '/lighting-repair-installation-los-angeles-ca',
      '/commercial-electrical-services-los-angeles-ca',
      '/electrical-maintenance-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'Is a retrofit the same as just changing bulbs?',
        a: 'Not quite. Bulb replacement is part of it, but a proper retrofit also considers fixtures, dimmers, and switching so the result is efficient and pleasant, not just less power-hungry.',
      },
      {
        q: 'Can my existing dimmers work with LED lighting?',
        a: 'Sometimes, but many older dimmers were not designed for LED loads. As part of the retrofit we match controls to the new lighting, which usually resolves flicker and hum.',
      },
      {
        q: 'Do you retrofit commercial spaces?',
        a: 'Yes. Commercial retrofits, including replacing fluorescent fixtures in offices and retail spaces, are a common part of our lighting work. Call (424) 512-2695 to discuss your space.',
      },
    ],
  },
  {
    path: '/electrical-maintenance-los-angeles-ca',
    name: 'Electrical Maintenance and Additions',
    blurb:
      'Preventive electrical maintenance and circuit additions to keep Los Angeles properties running reliably.',
    intro: [
      'Electrical systems age quietly. Connections loosen, devices wear, and circuits that were fine for the original building become overloaded as properties add equipment. Noble Electric provides electrical maintenance and additions in Los Angeles, CA, keeping residential and commercial systems in good working order and extending them when a property grows.',
      'Maintenance is also the time to make sensible additions: a circuit for new equipment, an outlet where one is missing, or capacity improvements that support how the property is used today.',
    ],
    covers: [
      'Periodic inspection of accessible panels, devices, and connections',
      'Tightening and correction of connections found during maintenance',
      'Addition of new circuits for equipment, remodels, and room additions',
      'Adding outlets, switches, and fixtures to existing circuits where capacity allows',
      'Preventive replacement of worn devices before they fail',
    ],
    problems: [
      'A property that has grown well beyond its original electrical design',
      'Recurring minor faults: an outlet here, a tripping breaker there',
      'Equipment being added to circuits that are already heavily used',
      'Buildings that have not had electrical maintenance in many years',
    ],
    who: [
      'Homeowners planning additions, remodels, or new equipment',
      'Owners of older properties who want preventive maintenance',
      'Businesses that rely on their electrical systems daily',
      'Property managers maintaining buildings across tenants',
    ],
    expect: [
      'A phone conversation about the property, its age, and your concerns',
      'A maintenance visit or addition project scoped to what the property actually needs',
      'Plain-language notes on what we found, what we did, and what to watch for',
      'A relationship with an electrician who knows your building for future needs',
    ],
    safety:
      'Electrical maintenance should always include a safety lens: if any device, cord, or panel shows heat, discoloration, or damage, stop using it and have it evaluated promptly.',
    imageId: IMG.multimeter,
    imageAlt: 'Electrician testing electrical connections with a multimeter during maintenance in Los Angeles, CA',
    related: [
      '/residential-electrical-services-los-angeles-ca',
      '/commercial-electrical-services-los-angeles-ca',
      '/electrical-panel-upgrades-los-angeles-ca',
    ],
    faqs: [
      {
        q: 'How often should electrical maintenance be done?',
        a: 'It depends on the age of the building and how heavily the system is used. Older properties and commercial spaces generally benefit from more frequent attention. We suggest a schedule based on what we find, not a generic rule.',
      },
      {
        q: 'Can you add a circuit for new equipment?',
        a: 'Usually, yes, depending on panel capacity and the routing involved. Describe the equipment during your call and we will discuss what the addition involves.',
      },
      {
        q: 'Is maintenance really necessary if nothing is wrong?',
        a: 'Maintenance is how small problems are found before they become outages or safety issues, particularly in older buildings. It is optional, but it is the sensible choice for most properties.',
      },
    ],
  },
];

export function getService(path: string) {
  return services.find((s) => s.path === path);
}
