type PolicySection = { title: string; intro?: string; items: readonly { text: string; conditions?: readonly string[] }[] };

export const policyIntro = "To ensure a smooth and pleasant experience for everyone, we request all clients to carefully review and adhere to the following studio policies.";
export const policyClosing = "By confirming a booking and making the advance payment, the client acknowledges and agrees to abide by the Studio Policy & Terms of Use of NKB Shot Fifty.";

export const policySections: readonly PolicySection[] = [
  {
    title: "Booking & Payment Terms",
    items: [
      {
        text: "100% advance payment is required to confirm and reserve your studio booking."
      },
      {
        text: "Studio slots are allocated on a first-confirmed basis."
      }
    ]
  },
  {
    title: "Studio Access & Rental Time",
    items: [
      {
        text: "Studio rental time commences at the scheduled call time. Any delay in arrival by the client or their team will not entitle them to an extension of the booked time slot."
      },
      {
        text: "Rental time ends when the last member of the client's team exits the studio."
      },
      {
        text: "Setup and pack-up must be accommodated within the booked hours."
      },
      {
        text: "A 20–30 minute grace period may be allowed exclusively for pack-up, subject to availability."
      },
      {
        text: "Overstaying beyond 30 minutes will attract full hourly charges."
      },
      {
        text: "If another booking is scheduled immediately after yours, the studio must be vacated at the scheduled end time."
      },
      {
        text: "Access is restricted to the booked studio zones only."
      }
    ]
  },
  {
    title: "Crew Size",
    items: [
      {
        text: "The studio is designed to accommodate 6–7 people, excluding NKB Shot Fifty staff."
      },
      {
        text: "The total number of attendees, including crew, talent, clients and guests, must be communicated to and agreed upon with NKB Shot Fifty at the time of booking."
      }
    ]
  },
  {
    title: "Studio Usage & Etiquette",
    items: [
      {
        text: "Please remove footwear before entering the studio. On-camera talent may wear clean footwear."
      },
      {
        text: "Standing on furniture or using it for unintended purposes is strictly prohibited."
      },
      {
        text: "Furniture must be lifted and moved carefully. Dragging furniture is not permitted."
      },
      {
        text: "All furniture, props and studio arrangements must be restored to their original positions before departure."
      },
      {
        text: "Please handle all studio facilities and amenities with care."
      }
    ]
  },
  {
    title: "Cleanliness & Waste Disposal",
    items: [
      {
        text: "Littering within or around the studio premises is strictly prohibited."
      },
      {
        text: "All waste must be disposed of in the designated bins. Additional garbage bags will be provided upon request."
      },
      {
        text: "Food and beverages may only be consumed in designated areas and are strictly prohibited in shooting areas."
      },
      {
        text: "Clients are responsible for leaving all areas used during the shoot clean and free of waste."
      }
    ]
  },
  {
    title: "Restricted Activities",
    items: [
      {
        text: "Use of paint, powder, flour, confetti, glitter, feathers, smoke machines, firecrackers or party poppers."
      },
      {
        text: "Drilling, painting, nailing, taping or making alterations to walls, fixtures or surfaces."
      },
      {
        text: "Use of open flames or candles."
      },
      {
        text: "Photography or videography inside washrooms."
      },
      {
        text: "Food and beverage shoots involving potential spills, stains or residue."
      },
      {
        text: "NKB Shot Fifty reserves the right to inspect and restrict the use of any external materials that may pose a risk to the studio premises, furniture, equipment or fixtures."
      }
    ],
    intro: "The following activities require prior written approval from NKB Shot Fifty."
  },
  {
    title: "Damage & Cleaning Charges",
    items: [
      {
        text: "Clients are fully responsible for any damage or loss to studio property, furniture, props, fixtures or equipment during the rental period."
      },
      {
        text: "Damages will be billed at the actual cost of repair or replacement."
      },
      {
        text: "A cleaning fee of ₹2,000 will apply under any of the following circumstances.",
        conditions: [
          "The studio is left excessively dirty or littered.",
          "Stains, spills or residue are found on studio surfaces, furniture or props.",
          "Food and beverage shoots are conducted without adequate protective covering."
        ]
      },
      {
        text: "Clients planning shoots involving messy props or materials are advised to book additional time for cleanup."
      }
    ]
  },
  {
    title: "Facilities",
    items: [
      {
        text: "Separate washrooms are available for men and women."
      }
    ]
  },
  {
    title: "Parking",
    items: [
      {
        text: "Limited parking may be available around the studio premises, subject to availability."
      },
      {
        text: "Vehicles must not obstruct entrances, gates or neighbouring properties."
      },
      {
        text: "Generator parking in front of the studio is not permitted."
      }
    ]
  },
  {
    title: "Cancellations & Rescheduling",
    items: [
      {
        text: "All confirmed bookings are non-refundable."
      },
      {
        text: "Cancellation or rescheduling requests made 24 hours or more before the scheduled booking may be eligible for studio credit, subject to availability."
      },
      {
        text: "Requests made less than 24 hours before the scheduled booking may be eligible for partial studio credit."
      },
      {
        text: "No-shows will not be eligible for any credit or refund."
      }
    ]
  },
  {
    title: "General Conduct & Acceptance of Terms",
    items: [
      {
        text: "NKB Shot Fifty reserves the right to terminate a shoot without refund in the event of policy violations, unsafe conduct or misuse of the studio premises."
      }
    ]
  }
];
