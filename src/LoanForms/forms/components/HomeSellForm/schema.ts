import { z } from "zod";
import { differenceInYears } from "date-fns";

export const homeSellSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(15, "First name cannot exceed 15 characters")
    .refine((val) => !/\d/.test(val), {
      message: "Numbers are not allowed",
    })
    .refine((val) => /^[A-Za-z ]+$/.test(val), {
      message: "Only letters  are allowed",
    })
    .refine((val) => (val.match(/ /g) || []).length <= 1, {
      message: "Only up to 1 spaces allowed",
    }),

  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(15, "Last name cannot exceed 15 characters")
    .refine((val) => !/\d/.test(val), {
      message: "Numbers are not allowed",
    })
    .refine((val) => /^[A-Za-z ]+$/.test(val), {
      message: "Only letters and spaces are allowed",
    })
    .refine((val) => (val.match(/ /g) || []).length <= 2, {
      message: "Only up to 2 spaces allowed",
    }),

  

  Email: z
    .string()
    .email("Please enter a valid email address.")
    .refine((val) => {
      // Allowed top-level domains (TLDs)
      const allowedTLDs = [
        "com",
        "org",
        "net",
        "in",
        "edu",
        "gov",
        "io",
        "info",
        
        // you can expand this list as needed
      ];

      const domainParts = val.split("@")[1]?.toLowerCase().split("."); // split domain by dots
      if (!domainParts || domainParts.length < 2) return false; // must have at least one dot

      const tld = domainParts[domainParts.length - 1]; // get last part
      return allowedTLDs.includes(tld);
    }, "Email must end with a valid domain like .com, .in, .org"),

  // Phone: must start with country code and have exactly 10 digits after country code

  phone: z
    .string()
    .min(10, "Enter a valid 10-digit phone number")
    .max(10, "Enter a valid 10-digit phone number")
    .refine((val) => !/^[01]/.test(val), {
      message: "Phone number can't start with 0 or 1",
    })
    .regex(/^[0-9]+$/, "Phone number must contain only digits"),

 
  OfferSelection: z.string().min(1, "Select Your purpose"),

  homeType: z.string().min(1, "Select your Home Type"),

  homeStatus: z.string().min(1, "Select Status of Home"),



  homeSellingReason: z.string().min(1, "select your reason?"),
  homeSellTime: z.string().min(1, "sell time is required"),
  homeRealStateStatus:z.string().min(1, " Selecting one is required"),

  // PIN code: must be exactly 6 digits
  zipCode: z
    .string()
    .regex(/^[0-9]+$/, "ZIP code must contain only numbers")
    .min(5, "ZIP code must be exactly 5 digits")
    .max(5, "ZIP code must be exactly 5 digits"),

  
});

// Type for React Hook Form
export type HomeSellSchemaType = z.infer<typeof homeSellSchema>;
