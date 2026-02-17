
export const navigateToLoanForm = (navigate, loanKey) => {
  if (!loanKey) {
    console.error(" Missing loanKey for navigation");
    return;
  }

  //   URL for diffrent form type
  navigate(`/forms?formtype=${loanKey}`);  
  // It will show in URL for more info open routingPages folder
};
