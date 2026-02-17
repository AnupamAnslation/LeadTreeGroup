"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  LocalizationProvider,
  DatePicker,
  ClockIcon,
} from "@mui/x-date-pickers";
import {
  Slider,
  MenuItem,
  Select,
  FormControl,
  CircularProgress,
} from "@mui/material";
import PhoneInput from "react-phone-input-2";

import { differenceInYears } from "date-fns";
import toast, { Toaster } from "react-hot-toast";
import { debtReliefLoanSchema, DebtReliefLoanSchemaType } from "./schema";
import { Lock, Speed } from "@mui/icons-material";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DebtReliefForm() {

// --- I have used this for environment detection 
  const environment =
  (import.meta as any).env.MODE === "development"
    ? "development"
    : "production";

const FINAL_SUBMIT_KEY = "debtLoan_final_submit_time";
const FORMDOWN_TIME = 5 * 60 * 1000; // 5 minutes 





  // It will get the session id for identifying the Form submsiion like Partial or Final submission
  const getSessionId = () => {
    let sessionId = sessionStorage.getItem("lead_session_id");

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem("lead_session_id", sessionId);
    }

    return sessionId;
  };





  const [steps, setSteps] = useState<any[]>([]);
 
  const [loading, setLoading] = useState<boolean>(true);
const [submitLoader,setSubmitLoader]=useState<boolean>(false)

const [currentStep, setCurrentStep] = useState<number>(() => {
  if (typeof window !== "undefined") {
    const storedStep = localStorage.getItem("DebtLoanCurrentStep");
    return storedStep ? Number(storedStep) : 0;
  }
  return 0;
});




  // --- Load defaultValues from localStorage ---
  const storedData =
    typeof window !== "undefined"
      ? localStorage.getItem("DebtReliefFormData")
      : null;

  const defaultValues: DebtReliefLoanSchemaType = storedData
    ? JSON.parse(storedData)
    : {
        debtAmount: 200000,
        fullName: "",
        EmploymentStatus: "",
        anualIncome: "",
        email: "",
        phone: "",
        zipCode: "",
        dob: null,
        loanUrgency: "",
        creditScore: "",
      };

  const {
    control,
    handleSubmit,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<DebtReliefLoanSchemaType>({
    resolver: zodResolver(debtReliefLoanSchema),
    mode: "onTouched",
    defaultValues,
  });

  const allValues = watch();
const navigate=useNavigate()

  // --- Persist form data to localStorage ---
  useEffect(() => {
    localStorage.setItem("DebtReliefFormData", JSON.stringify(allValues));
  }, [allValues]);

  // Fetch JSON data from public folder
  useEffect(() => {
    let mounted = true;
    const fetchSteps = async () => {
      try {
        const res = await fetch("/LoanFormsData/DebtReliefLoanData.json");
        if (!res.ok) throw new Error("Failed to load form data");
        const data = await res.json();
        if (mounted) {
          const flatSteps: any[] = [];
          data.forEach((step: any) => {
            step.fields.forEach((field: any) => {
              flatSteps.push({ ...field, step: step.step, title: step.title });
            });
          });
          setSteps(flatSteps);
        }
      } catch (err) {
        console.error("Error loading form data:", err);
        if (mounted) setSteps([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchSteps();
    return () => {
      mounted = false;
    };
  }, []);

 // i've used this use effect to store the currrent step of the form
  useEffect(() => {
  localStorage.setItem(
    "DebtLoanCurrentStep",
    currentStep.toString()
  );
}, [currentStep]);






   const buildPayload = (
     data: any,
     submissionType: "partial" | "final"
   ) => {
     return {
       secret_token: "cc-ASJFSNFRGF",
       data_list: [
         {
           source_name: "leadtreegroup.com",
           json_data: {
             loan_type: "debtReliefLoan",
             submission_type: submissionType,
             environment: environment,
             client_source:
               window.location.hostname === "localhost"
                 ? "localhost"
                 : "end_user",
             page_url: window.location.href,
             session_id: getSessionId(),
             timestamp: new Date().toISOString(),
             ...data,
           },
         },
       ],
     };
   };
   
   
   const isFinalSubmissionAllowed = () => {
     // development me It would work
     if (environment === "development") return true;
   
     const lastSubmitTime = localStorage.getItem(FINAL_SUBMIT_KEY);
     if (!lastSubmitTime) return true;
   
     const timeDiff = Date.now() - Number(lastSubmitTime);
     return timeDiff > FORMDOWN_TIME;
   };
   
   
   // For naviagting the submisson time
   useEffect(() => {
     if (!isFinalSubmissionAllowed()) {
       navigate("/already-submitted");
     }
   }, []);
   
   
   
   
     // Partial submisson of form submitting
     const savePartialData = async (data: any) => {
     const payload = buildPayload(data, "partial");
   
     try {
       const response = await fetch(
         "https://ads.ads-astra.com/api/ndatalab_workspace/receiver-bucket1",
         {
           method: "POST",
           headers: {
             "Content-Type": "application/json",
             "X-CSRFToken":
               "0SGf2FTPgeyUgPnYTYVc9anlbIQZGm7IxMpoojKCMfNlzykSuW93sk4yqD14TMPr",
           },
           body: JSON.stringify(payload),
         }
       );
   
       const result = await response.json();
      //  console.log(" PARTIAL SUBMISSION", result);
     } catch (e) {
       console.error(" Partial save failed", e);
     }
   };
   
   
   

   
   /// -- Final submit of the data --
   const onSubmit = async (data: any) => {
  if (submitLoader) return;

  const payload = buildPayload(data, "final");

  try {
    setSubmitLoader(true);

    const response = await fetch(
      "https://ads.ads-astra.com/api/ndatalab_workspace/receiver-bucket1",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken":
            "0SGf2FTPgeyUgPnYTYVc9anlbIQZGm7IxMpoojKCMfNlzykSuW93sk4yqD14TMPr",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    await response.json();

    //  FINAL SUBMIT KA TIME STORE 
    if (environment === "production") {
      localStorage.setItem(
        FINAL_SUBMIT_KEY,
        Date.now().toString()
      );
    }

    //  CLEAR ALL STORED FORM DATA
    localStorage.removeItem("DebtReliefFormData");
    localStorage.removeItem("DebtLoanCurrentStep");

    //  CLEAR SESSION
    sessionStorage.removeItem("lead_session_id");

    //  RESET STEP 
    setCurrentStep(0);

reset({
  debtAmount: 200000,
        fullName: "",
        EmploymentStatus: "",
        anualIncome: "",
        email: "",
        phone: "",
        zipCode: "",
        dob: null,
        loanUrgency: "",
        creditScore: "",
})

    //  REDIRECT Page
    navigate("/successPage");

  } catch (error) {
    console.error(" Final submit failed", error);
  } finally {
    setSubmitLoader(false);
  }
};


   // Toaster error message
  const onError = () => {
    toast.error("Please fill all required fields correctly!");
  };

  const nextStep = async () => {
    const currentFields = steps
      .filter((_, idx) => idx === currentStep)
      .map((f) => f.name);

    // Force validation for untouched fields as well
    const valid = await trigger(currentFields, { shouldFocus: true });

    if (!valid) {
      // Show inline error messages only, no toaster
      return;
    }
savePartialData(allValues)
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const inputClass = `
    w-full md:w-md mt-8 px-3 py-3 md:px-3 md:py-3 text-[16px] sm:text-[15px] md:text-[18px] border rounded-lg focus:outline-none focus:ring-1 focus:ring-green-400 focus:bg-green-50 focus:border-green-200
transition-all duration-300 ease-in-out hover:scale-103`;

  const renderField = (field: any) => {
    const name = field.name;

    switch (field.type) {
      case "text":
      case "email":
        return (
          <div key={name} className="flex flex-col mb-6 items-center">
           <label className="mt-4 text-[27px] sm:text-[35px] md:text-3xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
              {field.label}
            </label>

            <Controller
              name={name}
              control={control}
              rules={{ required: `${field.label} is required` }}
              render={({ field: rhfField }) => (
                <input
                  {...rhfField}
                  type={field.type}
                  placeholder={field.placeholder || ""}
                  className={`${inputClass} ${
                    (errors as any)[name]
                      ? "border-red-500 text-red-500"
                      : "border-gray-300"
                  }`}
                />
              )}
            />
            {(errors as any)[name] && (
              <span className="text-red-500 text-sm mt-1">
                {(errors as any)[name]?.message}
              </span>
            )}
          </div>
        );

  
 case "zip":
        return (
          <div key={name} className="flex flex-col mb-6 items-center">
            <label className="mt-4 text-[28px] sm:text-[35px] md:text-4xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
              {field.label}
            </label>
            <Controller
              name={name}
              control={control}
              rules={{ required: `${field.label} is required` }}
              render={({ field: rhfField }) => (
                <input
                  {...rhfField}
                  type={field.type}
                  maxLength={5}
                  placeholder={field.placeholder || ""}
                  className={`${inputClass} ${
                    (errors as any)[name]
                      ? "border-red-500 text-red-500"
                      : "border-gray-300"
                  }`}
                />
              )}
            />
            {(errors as any)[name] && (
              <span className="text-red-500 text-sm md:text-base mt-1">
                {(errors as any)[name]?.message}
              </span>
            )}
          </div>
        );



       case "phone":
              return (
                <div key={name} className="flex flex-col mb-6 items-center">
                 <label className="mt-4 text-[28px] sm:text-[35px] md:text-4xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
                    {field.label}
                  </label>
      
                  <Controller
                    name={name}
                    control={control}
                    rules={{
                      required: "Phone number is required",
                      validate: (val) => {
                        if (!val) return "Phone number is required";
      
                        const cleaned = val.replace(/\s/g, "");
                        if (!/^[1-9][0-9]{9}$/.test(cleaned)) {
                          return "Enter a valid 10-digit phone number (cannot start with 0)";
                        }
      
                        return true;
                      },
                    }}
                    render={({ field: rhfField }) => (
                      <input
                        type="tel"
                        {...rhfField}
                        placeholder="Enter 10-digit phone number"
                        maxLength={10}
                        className={`w-full md:w-md mt-8 px-3 py-3 md:px-3 md:py-3 text-[16px] sm:text-[15px] md:text-[18px] border rounded-lg focus:outline-none focus:ring-1 focus:ring-green-400 focus:bg-green-50 focus:border-green-200
      transition-all duration-300 ease-in-out hover:translate-y-1 hover:scale-103 ${
                          errors[name]
                            ? "border-red-500 text-red-600 text-base focus:ring-red-400"
                            : "border-gray-300 focus:border-blue-500"
                        }`}
                      />
                    )}
                  />
      
                  {(errors as any)[name] && (
                    <span className="text-red-500 text-[13px] sm:text-[14px] md:text-[16px] mt-2 text-center sm:text-left">
                      {(errors as any)[name]?.message}
                    </span>
                  )}
                </div>
              );


     case "date":
             return (
               <div key={name} className="flex flex-col mb-6 items-center w-full">
                 {/* Label */}
                 <label className="mt-4 text-[28px] sm:text-[35px] md:text-4xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
                   {field.label}
                 </label>
     
                 <Controller
                   name={name}
                   control={control}
                   defaultValue={
                     defaultValues.dob ? new Date(defaultValues.dob) : null
                   }
                   rules={{
                     required: "Choose your Date of Birth",
                     validate: (value) => {
                       if (!value) return "Choose your Date of Birth";
     
                       const dateValue =
                         value instanceof Date ? value : new Date(value);
                       if (isNaN(dateValue.getTime())) return "Invalid date";
     
                       const age = differenceInYears(new Date(), dateValue);
                       if (age < 18) return "You must be at least 18 years old";
     
                       return true;
                     },
                   }}
                   render={({ field: rhfField, fieldState }) => (
                     <div className="w-full md:w-md mt-10">
                       <LocalizationProvider dateAdapter={AdapterDateFns}>
                         <DatePicker
                           {...rhfField}
                           disableFuture
                           openTo="day"
                           views={["day", "year", "month"]}
                           onChange={(date) => rhfField.onChange(date)}
                           value={rhfField.value}
                           maxDate={
                             new Date(
                               new Date().setFullYear(new Date().getFullYear() - 18),
                             )
                           }
                           
                           slotProps={{
                             textField: {
                               fullWidth: true,
                               placeholder: field.placeholder || "DD/MM/YYYY",
                               error: !!fieldState.error,
                               helperText: fieldState.error?.message,
                               sx: {
                                 "& .MuiOutlinedInput-root": {
                                   borderRadius: "25px",
                                   backgroundColor: "#fff",
                                   transition: "all 0.5s ease",
                                   "& fieldset": {
                                     borderColor: fieldState.error
                                       ? "#22c55e"
                                       : "red",
                                   },
                                   "&:hover .MuiOutlinedInput-notchedOutline": {
                                     borderColor: "#16A34A",
                                   },
     
                                   "&.Mui-focused .MuiOutlinedInput-notchedOutline":
                                     {
                                       borderColor: "#22c55e",
                                       boxShadow: "0 0 0 2px rgba(34,197,94,0.25)",
                                     },
                                 },
     
                                 "& input": {
                                   padding: "14px 10px",
                                   fontSize: "15px",
                                   fontWeight: 500,
                                 },
     
                                 "& input:focus-visible": {
                                   outline: "none",
                                 },
     
                                 "& .MuiFormHelperText-root": {
                                   marginTop: "8px",
     
                                   fontSize: "12px",
                                 },
                               },
                             },
                           }}
                         />
                       </LocalizationProvider>
                     </div>
                   )}
                 />
               </div>
             );

       case "slider":
              return (
                <div
                  key={name}
                  className="flex flex-col items-center w-full relative "
                >
                  {/* Label */}
                 <label className="mt-4 text-[28px] sm:text-[35px] md:text-4xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
                    {field.label}
                  </label>
      
                  {/* Slider Container */}
                  <div className="mt-2 w-full md:w-md min-h-[150px] flex flex-col justify-center">
                    <Controller
                      name={name}
                      control={control}
                      render={({ field: rhfField }) => {
                        const current = rhfField.value || field.min;
      
                        return (
                          <>
                            {/* Current Value */}
                            <div className="flex justify-center mb-3">
                              <span className="text-gray-900 font-semibold text-[22px] md:text-2xl">
                                ₹ {(current / 100000).toFixed(1)} Lakh
                              </span>
                            </div>
      
                            {/* Slider */}
                            <Slider
                              min={field.min}
                              max={field.max}
                              step={field.step}
                              value={current}
                              onChange={(_, value) => rhfField.onChange(value)}
                              sx={{
                                height: 6,
                                "& .MuiSlider-track": {
                                  backgroundColor: "#16A34A",
                                },
                                "& .MuiSlider-rail": {
                                  backgroundColor: "#d1d5db",
                                },
                                "& .MuiSlider-thumb": {
                                  width: 25,
                                  height: 25,
                                  backgroundColor: "#06923E",
                                  "&:hover, &.Mui-focusVisible, &.Mui-active": {
                                    boxShadow: "0 0 0 8px rgba(5, 150, 105, 0.16)",
                                  },
                                },
                              }}
                            />
      
                            {/* Min / Max Labels */}
                            <div className="flex justify-between  text-gray-600 text-xs md:text-sm font-medium">
                              <span>₹ {(field.min / 100000).toFixed(1)} Lakh</span>
                              <span>₹ {(field.max / 100000).toFixed(1)} Lakh</span>
                            </div>
                          </>
                        );
                      }}
                    />
                  </div>
                </div>
              );

     case "select":
             return (
               <div key={name} className="flex flex-col mb-6 items-center w-full">
                 {/* Label */}
                 <label className="mt-4 text-[28px] sm:text-[35px] md:text-4xl xl:text-4xl  text-center font-semibold text-black leading-snug  flex flex-col items-center">
                   {field.label}
                 </label>
     
                 {/* FIXED WIDTH SELECT AREA */}
                 <div className="w-full md:w-md mt-8  ">
                   <FormControl
                     sx={{
                       width: "100%",
                       "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                         borderColor: "#22c55e",
                       },
                     }}
                   >
                     <Controller
                       name={name}
                       control={control}
                       defaultValue=""
                       rules={{
                         required: field.required
                           ? `${field.label} is required`
                           : false,
                       }}
                       render={({ field: rhfField }) => (
                         <Select
                           {...rhfField}
                           displayEmpty
                           sx={{
                             backgroundColor: "#FFFFFF",
                             borderRadius: "10px", // rounded-lg feel
                             transition: "all 0.3s ease",
                             "& .MuiSelect-select": {
                               padding: "14px 16px",
                               fontSize: "16px",
                               color: rhfField.value ? "#000" : "#6B7280",
                             },
                             "&:hover": {
                               transform: "translateY(0.5px) scale(1.001)",
                             },
                           }}
                           MenuProps={{
                             PaperProps: {
                               sx: {
                                 borderRadius: 2,
                                 mt: 3,
     
                                 p: 1,
                                 boxShadow: "0px 4px 12px rgba(0,0,0,0.12)",
                               },
                             },
                           }}
                         >
                           {/* Placeholder */}
                           <MenuItem value="" disabled>
                             {field.placeholder ?? "Select an option"}
                           </MenuItem>
     
                           {/* Options */}
                           {field.options?.map((opt, idx) => (
                             <MenuItem
                               key={idx}
                               value={opt.value ?? opt}
                               sx={{
                                 py: 1.4,
                                 px: 1.8,
                                 display: "flex",
                                 gap: 5,
                                 mb: 1.1,
                                 borderRadius: 2,
                                 fontSize: "15px",
                                 border: "1.2px solid #E5E7EB",
                                 "&:hover": {
                                   backgroundColor: "#E5E7EB",
                                   borderColor: "#16A34A",
                                 },
                                 "&.Mui-selected": {
                                   backgroundColor: "#BBF7D0 !important",
                                   borderColor: "#16A34A",
                                 },
                               }}
                             >
                               {opt.label ?? opt}
                             </MenuItem>
                           ))}
                         </Select>
                       )}
                     />
     
                     {/* Error */}
                     {(errors as any)[name] && (
                       <span className="text-red-500 text-sm mt-2 block text-center">
                         {(errors as any)[name]?.message}
                       </span>
                     )}
                   </FormControl>
                 </div>
               </div>
             );

      default:
        return null;
    }
  };



  const progress =
    steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center min-h-screen px-4">
        <CircularProgress color="success" size={60} />
        <span className="mt-4 text-lg sm:text-base text-gray-700 text-center">
          Loading...
        </span>
      </div>
    );

  if (!steps || steps.length === 0)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>No form configuration found.</p>
      </div>
    );

  return (
    <>

    <div className="flex flex-col items-center justify-center">
 <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000, // 3 seconds default
          style: {
            marginLeft: "30px",
            padding: "15px 20px",
            minWidth: "220px",
            maxWidth: "90%",
            borderRadius: "12px",
            fontSize: "15px",
            fontWeight: 500,
            boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
            wordBreak: "break-word",
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: "#16A34A",
              secondary: "#fff",
            },
          },
          error: {
            duration: 3000,
            iconTheme: {
              primary: "#DC2626",
              secondary: "#fff",
            },
          },
        }}
      />
      <div className="w-full max-w-xl p-6 md:p-8 rounded-lg z-10 items-center justify-center">
        <div className="w-full max-w-xl  md:p-8 rounded-2xl  ">
          <div className="w-full h-1 mb-6 bg-gray-300 rounded-full">
            <div
              className="h-1 bg-green-600 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <form
            onSubmit={handleSubmit(onSubmit, onError)}
            className="flex flex-col items-center min-h-[400px] relative"
          >
            <div className="flex justify-center items-center mt-4 ">
              <h1 className="text-[16px] text-green-600">Debt Relief Loan</h1>
            </div>

            {steps.map((field, idx) => (
              <div
                key={field.name}
                style={{ display: idx === currentStep ? "block" : "none" }}
              >
                {renderField(field)}
              </div>
            ))}

            {currentStep < steps.length && (
              <div
                className="
    relative top-5 mt-5 w-full
    flex flex-col gap-3
    md:flex-row md:justify-between md:items-center
  "
              >
                {/* LEFT SIDE */}
                {currentStep > 0 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="
        w-full md:w-30 text-center
        flex items-center justify-center
        px-5 py-3 md:px-5 md:py-2
        text-[17px] md:text-[18px]
        bg-gray-200 hover:bg-gray-300
        rounded-lg transition duration-200 cursor-pointer
      "
                  >
                     Back
                  </button>
                ) : (
                  // spacer only for md+
                  <div className="hidden md:block" />
                )}

                {/* RIGHT SIDE */}
                {currentStep < steps.length - 1 && (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="
        w-full md:w-30 text-center
        px-5 py-3 md:px-5 md:py-2
        text-[17px] md:text-[18px]
        bg-green-600 hover:bg-green-700
        text-white rounded-lg
        transition duration-200 cursor-pointer
      "
                  >
                    Next 
                  </button>
                )}
              </div>
            )}



            {currentStep === steps.length - 1 && (
                          <button
                            type="submit"
                            disabled={submitLoader}
                            className="
                              w-full md:w-sm
                              px-4 py-3 sm:px-5 sm:py-4
                              text-[17px] sm:text-[18px]
                              bg-green-600 hover:bg-green-700
                              text-white font-semibold
                              rounded-lg
                              mt-10 
                              transition ease-in-out duration-200
                              cursor-pointer
                              disabled:opacity-70 disabled:cursor-not-allowed
                            "
                          >
                            {submitLoader ? (
                              <div className="flex items-center justify-center gap-2">
                                <Loader2 className="animate-spin h-5 w-5" />
                                Submitting...
                              </div>
                            ) : (
                              "Register"
                            )}
                          </button>
                        )}
          </form>
        </div>
    </div>
     

        <div className="flex w-full flex-col justify-center items-center relative sm:bottom-0 ">
          <div className="flex items-center justify-center ">
            <ClockIcon className="text-gray-900 mt-1 sm:mt-2" />
            <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] font-semibold text-gray-700 text-center leading-tight">
              Complete this form in 2 minutes or less
            </p>
          </div>

          <div className="flex items-center justify-center gap-1 mt-1">
            <Lock className="text-gray-900" />
            <p className="text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] font-semibold text-gray-700 text-center leading-tight mt-[2px]">
              Your information is securely encrypted
            </p>
          </div>
          
        </div>
      </div>
    </>
  );
}
