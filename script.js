const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");
const prices = document.querySelectorAll(".price");
const billingUnits = document.querySelectorAll(".billing-unit");
const planButtons = document.querySelectorAll(".plan-cta");
const selectionMessage = document.getElementById("selectionMessage");

const billingButtons = {
  monthly: monthlyButton,
  yearly: yearlyButton
};

function setBillingPeriod(period) {
  // Update every price using the values stored in its HTML data attributes.
  prices.forEach(function (price) {
    price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
  });

  // Update the billing label below every price.
  billingUnits.forEach(function (unit) {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  // Keep the selected button visually active and accessible.
  Object.keys(billingButtons).forEach(function (key) {
    const isActive = key === period;
    billingButtons[key].classList.toggle("active", isActive);
    billingButtons[key].setAttribute("aria-pressed", String(isActive));
  });
}

monthlyButton.addEventListener("click", function () {
  setBillingPeriod("monthly");
});

yearlyButton.addEventListener("click", function () {
  setBillingPeriod("yearly");
});

// Give each call-to-action a small working interaction.
// This demo does not process payments or create an account.
planButtons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    event.preventDefault();
    const planName = button.dataset.plan;
    selectionMessage.textContent = "You selected the " + planName + " plan. Sign-up can be connected here.";
  });
});

// Show monthly prices when the page first loads.
setBillingPeriod("monthly");
