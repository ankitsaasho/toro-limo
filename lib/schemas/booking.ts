import { z } from 'zod';

export const bookingSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),

  vehicle: z.string().min(1, { message: "Please select a vehicle" }),

  pickupDate: z.string().min(1, { message: "Please select pickup date" }),
  pickupTime: z.string().min(1, { message: "Please select pickup time" }),
  pickupLocation: z.string().min(5, { message: "Please enter pickup location" }),
  dropoffLocation: z.string().min(5, { message: "Please enter dropoff location" }),

  transferType: z.enum(["oneWay", "roundTrip"])
    .refine((val) => val, { message: "Please select transfer type" }),

  passengers: z.number().min(1, { message: "Number of passengers is required" }),
  serviceType: z.string().min(1, { message: "Please select service type" }),
  additionalNotes: z.string().optional(),

  returnDate: z.string().optional(),
  returnTime: z.string().optional(),
  serviceHours: z.number().optional(),
  returnPickupLocation: z.string().optional(),
  returnDropoffLocation: z.string().optional(),
}).refine((data) => {
  if (data.transferType === "roundTrip") {
    return (
      data.returnDate &&
      data.returnTime &&
      data.serviceHours &&
      data.returnPickupLocation &&
      data.returnDropoffLocation
    );
  }
  return true;
}, {
  message: "All return trip fields are required for round trip",
  path: ["returnDate"],
});

export type BookingFormData = z.infer<typeof bookingSchema>;
