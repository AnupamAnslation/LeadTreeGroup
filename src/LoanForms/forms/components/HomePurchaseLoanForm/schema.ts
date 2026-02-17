import { z } from "zod";
import { differenceInYears } from "date-fns";

export const HomePurchase = z.object({
  PropertyPlan: z.string().min(1, "Property type is required"),
  propertyType: z.string().min(1, "Property usage is required"),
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


phone: z
  .string()
  .min(10, "Enter a valid 10-digit phone number")
  .max(10, "Enter a valid 10-digit phone number")
  .refine((val) => !/^[01]/.test(val), {
    message: "Phone number can't start with 0 or 1",
  })
  .regex(/^[0-9]+$/, "Phone number must contain only digits"),

  EmploymentStatus: z.string().min(1, "Employment status is required"),
  militaryAvailablity: z.string().min(1, "Military status is required"),
  homeAvailablity: z.string().min(1, "Home status is required"),
  AnnualIncome: z.string().min(1, "Annual Income is required"),

    zipCode: z
    .string()
    .regex(/^[0-9]+$/, "ZIP code must contain only numbers")
    .min(5, "ZIP code must be exactly 5 digits")
    .max(5, "ZIP code must be exactly 5 digits"),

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
        "co",
        "edu",
        "gov",
        "io",
        "info",
        "biz",
        "us",
        "uk",
        "ca",
        "au",
        "de",
        "fr",
        "jp",
        // you can expand this list as needed
      ];

      const domainParts = val.split("@")[1]?.toLowerCase().split("."); // split domain by dots
      if (!domainParts || domainParts.length < 2) return false; // must have at least one dot

      const tld = domainParts[domainParts.length - 1]; // get last part
      return allowedTLDs.includes(tld);
    }, "Email must end with a valid domain like .com, .in, .org"),






  loanPurpose: z.string().min(1, "Loan purpose is required"),
  loanAmountValuation: z.number().min(500000, "Min value 10 Lakh"),
  homePrice: z.number().min(500000, "Min loan 5 Lakh"),

  creditScore: z.string().min(1, "Credit score is required"),
  previousLoan: z.string().min(1, "This field is required"),
});

export type HomePurchaseType = z.infer<typeof HomePurchase>;
